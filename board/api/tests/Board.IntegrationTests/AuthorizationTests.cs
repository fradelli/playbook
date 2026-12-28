using System.Net;
using Board.Domain.Access;
using Microsoft.AspNetCore.Mvc.Controllers;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;

namespace Board.IntegrationTests;

public sealed class AuthorizationTests(PostgresFixture postgres)
{
    private static readonly string[] _open =
        ["GET /health/live", "GET /health/ready", "POST /api/auth/set-password", "POST /api/auth/sign-in"];

    [Fact]
    public async Task Only_health_sign_in_and_link_use_answer_without_a_session()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var open = new List<string>();

        foreach (var (method, path) in GetOperations(factory))
        {
            using var response = await client.SendAsync(method, path, body: IsRead(method) ? null : new { });

            if (response.StatusCode == HttpStatusCode.Unauthorized)
            {
                await ErrorTests.AssertProblem(response, HttpStatusCode.Unauthorized, "invalid_session");
            }
            else
            {
                open.Add($"{method} {path}");
            }
        }

        Assert.Equal(_open, open.Order(StringComparer.Ordinal));
    }

    [Fact]
    public async Task Reader_receives_403_on_every_write_except_the_end_of_its_session()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        var writes = GetOperations(factory)
            .Where(operation => !IsRead(operation.Method))
            .Where(operation => !_open.Contains($"{operation.Method} {operation.Path}"))
            .Where(operation => operation.Path != "/api/auth/sign-out")
            .ToList();

        Assert.NotEmpty(writes);

        foreach (var (method, path) in writes)
        {
            using var response = await client.SendAsync(method, path, session, new { });

            await ErrorTests.AssertProblem(response, HttpStatusCode.Forbidden, "forbidden");
        }

        using var signOut = await client.SendAsync(HttpMethod.Post, "/api/auth/sign-out", session);
        Assert.Equal(HttpStatusCode.NoContent, signOut.StatusCode);
    }

    [Theory]
    [InlineData(AccountRole.Reader, HttpStatusCode.NoContent, HttpStatusCode.Forbidden, HttpStatusCode.Forbidden)]
    [InlineData(AccountRole.Member, HttpStatusCode.NoContent, HttpStatusCode.NoContent, HttpStatusCode.Forbidden)]
    [InlineData(AccountRole.Admin, HttpStatusCode.NoContent, HttpStatusCode.NoContent, HttpStatusCode.OK)]
    public async Task Each_role_does_what_it_may(
        AccountRole role,
        HttpStatusCode read,
        HttpStatusCode write,
        HttpStatusCode administer)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, session) = await client.CreateSignedInAsync("someone", role);

        using var readAnswer = await client.SendAsync(HttpMethod.Get, "/api/test/plain", session);
        using var writeAnswer = await client.SendAsync(HttpMethod.Post, "/api/test/plain", session);
        using var administerAnswer = await client.SendAsync(HttpMethod.Get, "/api/accounts", session);

        Assert.Equal(read, readAnswer.StatusCode);
        Assert.Equal(write, writeAnswer.StatusCode);
        Assert.Equal(administer, administerAnswer.StatusCode);
    }

    [Fact]
    public async Task Liveness_ignores_a_session_cookie_when_the_database_is_down()
    {
        using var factory = new ApiFactory();
        using var client = new AccessClient(factory);
        using var response = await client.SendAsync(HttpMethod.Get, "/health/live", "any-token");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    private static bool IsRead(HttpMethod method) => method == HttpMethod.Get;

    /// <summary>Lists what the API really serves, so a new operation enters these tests by itself.</summary>
    private static List<(HttpMethod Method, string Path)> GetOperations(ApiFactory factory) =>
        [.. factory.Services.GetRequiredService<EndpointDataSource>().Endpoints
            .OfType<RouteEndpoint>()
            .Where(endpoint => endpoint.Metadata.GetMetadata<ControllerActionDescriptor>()?
                .ControllerTypeInfo.Assembly == typeof(Program).Assembly)
            .Select(endpoint => (
                new HttpMethod(endpoint.Metadata.GetRequiredMetadata<HttpMethodMetadata>().HttpMethods.Single()),
                "/" + endpoint.RoutePattern.RawText!.Replace(
                    "{id:guid}",
                    Guid.Empty.ToString(),
                    StringComparison.Ordinal)))];
}

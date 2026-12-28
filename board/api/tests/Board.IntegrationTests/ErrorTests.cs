using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

namespace Board.IntegrationTests;

public sealed class ErrorTests : IDisposable
{
    private readonly ApiFactory _factory = new();

    public void Dispose() => _factory.Dispose();

    [Fact]
    public async Task Unknown_path_is_a_problem()
    {
        using var client = _factory.CreateClient();
        using var response = await client.GetAsync("/api/missing", TestContext.Current.CancellationToken);

        await AssertProblem(response, HttpStatusCode.NotFound, "resource_not_found");
    }

    [Fact]
    public async Task Wrong_method_is_a_problem_even_when_the_client_accepts_only_html()
    {
        using var client = _factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Post, "/health/live");
        request.Headers.Add("Accept", "text/html");
        using var response = await client.SendAsync(request, TestContext.Current.CancellationToken);

        await AssertProblem(response, HttpStatusCode.MethodNotAllowed, "bad_request");
    }

    [Fact]
    public async Task Unexpected_exception_hides_its_message()
    {
        using var client = _factory.CreateClient();
        using var response = await client.GetAsync("/api/test/unexpected", TestContext.Current.CancellationToken);

        var body = await AssertProblem(response, HttpStatusCode.InternalServerError, "internal_error");
        Assert.DoesNotContain("person@example.com", body, StringComparison.Ordinal);
        Assert.DoesNotContain(_factory.Logs, line => line.Contains("person@example.com", StringComparison.Ordinal));
        Assert.Contains(_factory.Logs, line => line.Contains("InvalidOperationException", StringComparison.Ordinal));
    }

    [Theory]
    [InlineData("{}")]
    [InlineData("{ not json")]
    public async Task Invalid_body_is_a_validation_problem(string json)
    {
        using var client = _factory.CreateClient();
        using var content = new StringContent(json, new System.Net.Http.Headers.MediaTypeHeaderValue("application/json"));
        using var response = await client.PostAsync("/api/test/validation", content, TestContext.Current.CancellationToken);

        await AssertProblem(response, HttpStatusCode.BadRequest, "validation_error");
    }

    [Theory]
    [InlineData("client-id.1", true)]
    [InlineData("has a space", false)]
    public async Task Request_id_of_the_caller_is_kept_only_when_it_is_safe(string sent, bool kept)
    {
        using var client = _factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/missing");
        request.Headers.Add("X-Request-Id", sent);
        using var response = await client.SendAsync(request, TestContext.Current.CancellationToken);

        Assert.Equal(kept, response.Headers.GetValues("X-Request-Id").Single() == sent);
    }

    internal static async Task<string> AssertProblem(HttpResponseMessage response, HttpStatusCode status, string code)
    {
        var problem = await response.Content.ReadFromJsonAsync<JsonElement>(TestContext.Current.CancellationToken);

        Assert.Equal(status, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
        Assert.Equal((int)status, problem.GetProperty("status").GetInt32());
        Assert.False(string.IsNullOrEmpty(problem.GetProperty("title").GetString()));
        Assert.Equal(code, problem.GetProperty("code").GetString());
        Assert.Equal(response.Headers.GetValues("X-Request-Id").Single(), problem.GetProperty("requestId").GetString());

        return problem.GetRawText();
    }
}

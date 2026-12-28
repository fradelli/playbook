using System.Net;
using System.Net.Http.Json;

namespace Board.IntegrationTests;

public sealed class OriginTests : IDisposable
{
    private readonly ApiFactory _factory = new();

    public void Dispose() => _factory.Dispose();

    [Theory]
    [InlineData(null)]
    [InlineData("https://other.example.com")]
    public async Task Change_from_another_origin_is_refused(string? origin)
    {
        using var response = await SendAsync(HttpMethod.Post, "/api/test/validation", origin);

        await ErrorTests.AssertProblem(response, HttpStatusCode.Forbidden, "origin_not_allowed");
    }

    [Fact]
    public async Task Change_from_the_application_is_accepted()
    {
        using var response = await SendAsync(HttpMethod.Post, "/api/test/validation", ApiFactory.AppOrigin);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task Read_needs_no_origin()
    {
        using var response = await SendAsync(HttpMethod.Get, "/health/live", origin: null);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    private async Task<HttpResponseMessage> SendAsync(HttpMethod method, string path, string? origin)
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Remove("Origin");
        using var request = new HttpRequestMessage(method, path);

        if (method == HttpMethod.Post)
        {
            request.Content = JsonContent.Create(new { name = "sample" });
        }

        if (origin is not null)
        {
            request.Headers.Add("Origin", origin);
        }

        return await client.SendAsync(request, TestContext.Current.CancellationToken);
    }
}

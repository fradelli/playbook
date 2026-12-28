using System.Net;
using Microsoft.AspNetCore.Hosting;

namespace Board.IntegrationTests;

public sealed class WebAppTests : IDisposable
{
    private const string EntryPage = "<!doctype html><title>Board</title>";

    private readonly DirectoryInfo _webRoot = Directory.CreateTempSubdirectory("board-web-");
    private readonly ApiFactory _factory = new();

    public WebAppTests()
    {
        File.WriteAllText(Path.Combine(_webRoot.FullName, "index.html"), EntryPage);
        _webRoot.CreateSubdirectory("assets");
        File.WriteAllText(Path.Combine(_webRoot.FullName, "assets", "index-1a2b.js"), "export {};");
        _factory.Settings[WebHostDefaults.WebRootKey] = _webRoot.FullName;
    }

    public void Dispose()
    {
        _factory.Dispose();
        _webRoot.Delete(recursive: true);
    }

    [Theory]
    [InlineData("/")]
    [InlineData("/sign-in")]
    [InlineData("/administration?filter=a.b")]
    [InlineData("/apiary")]
    public async Task Address_of_a_page_answers_the_entry_page(string address)
    {
        using var response = await GetAsync(address);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal(EntryPage, await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
        Assert.Equal("no-cache", response.Headers.CacheControl?.ToString());
        Assert.Contains("frame-ancestors 'none'", response.Headers.GetValues("Content-Security-Policy").Single(), StringComparison.Ordinal);
    }

    [Fact]
    public async Task File_with_a_hash_in_its_name_stays_in_the_cache()
    {
        using var response = await GetAsync("/assets/index-1a2b.js");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Contains("immutable", response.Headers.CacheControl?.ToString(), StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("/assets/index-old.js")]
    [InlineData("/api")]
    [InlineData("/api/missing")]
    [InlineData("/health/missing")]
    [InlineData("/openapi/board-api.json")]
    public async Task Missing_file_or_operation_never_answers_the_entry_page(string address)
    {
        using var response = await GetAsync(address);

        await ErrorTests.AssertProblem(response, HttpStatusCode.NotFound, "resource_not_found");
    }

    [Fact]
    public async Task Log_has_the_address_that_the_user_opened()
    {
        using var response = await GetAsync("/set-password");

        Assert.Contains(_factory.Logs, line => line.Contains("/set-password", StringComparison.Ordinal));
        Assert.DoesNotContain(_factory.Logs, line => line.Contains("index.html", StringComparison.Ordinal));
    }

    private async Task<HttpResponseMessage> GetAsync(string address)
    {
        using var client = _factory.CreateClient();

        return await client.GetAsync(address, TestContext.Current.CancellationToken);
    }
}

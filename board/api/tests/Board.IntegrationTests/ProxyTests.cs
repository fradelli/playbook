using System.Net;

namespace Board.IntegrationTests;

public sealed class ProxyTests
{
    [Theory]
    [InlineData("172.20.0.0/16", "172.20.0.2", "203.0.113.7 https app.example.com")]
    [InlineData("172.20.0.0/16", "172.21.0.2", "172.21.0.2 http localhost")]
    [InlineData(null, "127.0.0.1", "127.0.0.1 http localhost")]
    public async Task Forwarded_headers_count_only_from_a_trusted_network(string? network, string caller, string seen)
    {
        using var factory = new ApiFactory { CallerAddress = IPAddress.Parse(caller) };

        if (network is not null)
        {
            factory.Settings["Proxy:TrustedNetworks:0"] = network;
        }

        using var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/test/caller");
        request.Headers.Add("X-Forwarded-For", "203.0.113.7");
        request.Headers.Add("X-Forwarded-Host", "app.example.com");
        request.Headers.Add("X-Forwarded-Proto", "https");
        using var response = await client.SendAsync(request, TestContext.Current.CancellationToken);

        Assert.Equal(seen, await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
    }
}

using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.Extensions.Options;
using IPNetwork = System.Net.IPNetwork;

namespace Board.Api.Http;

internal static class ProxySetup
{
    /// <summary>Reads the client address, host, and scheme only when a trusted proxy sends them.</summary>
    public static IServiceCollection AddTrustedProxy(this IServiceCollection services)
    {
        services.AddOptions<ProxyOptions>().BindConfiguration(ProxyOptions.SectionName).ValidateOnStart();
        services.AddSingleton<IValidateOptions<ProxyOptions>, ProxyOptionsValidator>();
        services.AddOptions<ForwardedHeadersOptions>().Configure<IOptions<ProxyOptions>>((headers, proxy) =>
        {
            // The defaults trust the loopback address, and an empty list would trust everyone.
            headers.KnownIPNetworks.Clear();
            headers.KnownProxies.Clear();
            headers.ForwardedHeaders = ForwardedHeaders.None;

            foreach (var network in proxy.Value.TrustedNetworks)
            {
                headers.KnownIPNetworks.Add(IPNetwork.Parse(network));
                headers.ForwardedHeaders =
                    ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedHost | ForwardedHeaders.XForwardedProto;
            }
        });

        return services;
    }
}

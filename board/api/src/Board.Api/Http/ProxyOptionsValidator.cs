using System.Net;
using Microsoft.Extensions.Options;

namespace Board.Api.Http;

/// <summary>Names the variable that is wrong and never its value.</summary>
internal sealed class ProxyOptionsValidator : IValidateOptions<ProxyOptions>
{
    public ValidateOptionsResult Validate(string? name, ProxyOptions options)
    {
        var failures = options.TrustedNetworks
            .Select((network, index) => (network, index))
            .Where(item => !IPNetwork.TryParse(item.network, out var network) || network.PrefixLength == 0)
            .Select(item => $"Proxy__TrustedNetworks__{item.index} must be a network such as 172.20.0.0/16.")
            .ToList();

        return failures.Count > 0 ? ValidateOptionsResult.Fail(failures) : ValidateOptionsResult.Success;
    }
}

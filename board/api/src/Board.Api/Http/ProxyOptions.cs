namespace Board.Api.Http;

/// <summary>
/// Networks whose <c>X-Forwarded-*</c> headers the API accepts. Without one the API ignores the
/// headers: otherwise a client would choose its own address, host, and scheme.
/// </summary>
internal sealed class ProxyOptions
{
    public const string SectionName = "Proxy";

    public IReadOnlyList<string> TrustedNetworks { get; init; } = [];
}

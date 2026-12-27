using System.Net;
using System.Net.Sockets;

namespace Board.Api.Http;

internal static class ClientAddress
{
    private const int NetworkBytes = 8;

    /// <summary>
    /// Returns the address that the limits count. One IPv6 customer owns at least a /64 network, so its
    /// addresses count together.
    /// </summary>
    public static string GetClientAddress(this HttpContext context)
    {
        var address = context.Connection.RemoteIpAddress;

        if (address is null)
        {
            return "unknown";
        }

        if (address.IsIPv4MappedToIPv6)
        {
            address = address.MapToIPv4();
        }

        if (address.AddressFamily == AddressFamily.InterNetworkV6)
        {
            var bytes = address.GetAddressBytes();
            bytes.AsSpan(NetworkBytes).Clear();
            address = new IPAddress(bytes);
        }

        return address.ToString();
    }
}

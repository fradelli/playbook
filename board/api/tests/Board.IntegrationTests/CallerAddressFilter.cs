using System.Net;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;

namespace Board.IntegrationTests;

/// <summary>Sets the address of the caller before the API reads the request.</summary>
internal sealed class CallerAddressFilter(IPAddress? address) : IStartupFilter
{
    public Action<IApplicationBuilder> Configure(Action<IApplicationBuilder> next) => app =>
    {
        app.Use((HttpContext context, RequestDelegate run) =>
        {
            context.Connection.RemoteIpAddress = address;

            return run(context);
        });
        next(app);
    };
}

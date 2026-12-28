using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Net.Http.Headers;

namespace Board.Api.WebApp;

/// <summary>Serves the built page of <c>board/web/</c> from the web root, at the same address as the API.</summary>
internal static class WebAppSetup
{
    private const string EntryPage = "/index.html";

    // Vite puts a hash of the content in the name of each file of this folder.
    private const string HashedFiles = "/assets";

    // The page has no inline script or style, so a text that reaches the HTML cannot run.
    private const string ContentPolicy =
        "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

    private static readonly PathString[] _apiPaths = ["/api", "/health", "/openapi"];

    /// <summary>
    /// Answers every path outside the API. A path without a file extension is a page, and receives the entry page,
    /// which shows the page of that address. A file that does not exist answers 404.
    /// </summary>
    public static void UseWebApp(this WebApplication app) =>
        app.MapWhen(
            context => !Array.Exists(_apiPaths, path => context.Request.Path.StartsWithSegments(path)),
            pages =>
            {
                pages.Use(ServeEntryPageAsync);
                pages.UseStaticFiles(new StaticFileOptions { OnPrepareResponse = SetHeaders });
            });

    private static async Task ServeEntryPageAsync(HttpContext context, RequestDelegate next)
    {
        var requested = context.Request.Path;

        if (!Path.HasExtension(requested.Value))
        {
            context.Request.Path = EntryPage;
        }

        try
        {
            await next(context);
        }
        finally
        {
            // The request log shows the address that the user opened.
            context.Request.Path = requested;
        }
    }

    private static void SetHeaders(StaticFileResponseContext file)
    {
        var headers = file.Context.Response.Headers;

        headers.CacheControl = file.Context.Request.Path.StartsWithSegments(HashedFiles)
            ? "public, max-age=31536000, immutable"
            : "no-cache";
        headers.ContentSecurityPolicy = ContentPolicy;
        headers.XContentTypeOptions = "nosniff";
        headers[HeaderNames.XFrameOptions] = "DENY";
        headers["Referrer-Policy"] = "no-referrer";
    }
}

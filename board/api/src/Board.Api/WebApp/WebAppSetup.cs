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
    /// <summary>
    /// The three style sheets that <c>@dnd-kit/dom</c> adds while a person drags a card. The policy accepts exactly these
    /// texts, so an update of the package can need new values. The browser tests fail when one is missing.
    /// </summary>
    private const string DragStyles =
        "'sha256-SfDhpoUh8n8QBrLBdpPf5XpqLkR4s4xgJpta7uPOpvY=' "
        + "'sha256-P3zrZWkaCzrI/B9T0+WLFRTTY8rvTIfnbvP5TBI9Vgo=' "
        + "'sha256-YYLJe/bgx7gKdFc8dp3EM3/S8hpKeZs7JyhfBoZYPuk='";

    /// <summary>The style sheet that the <c>Select</c> of <c>@fradelli/ui</c> adds when its list opens. The same rules apply.</summary>
    private const string SelectStyle = "'sha256-kLmvWqfziFavKtqHqRsb90f006UAK2Dmd0It5Iz2KFA='";

    private const string ContentPolicy =
        "default-src 'self'; style-src 'self' " + DragStyles + " " + SelectStyle + "; img-src 'self' data:; object-src 'none'; "
        + "base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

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

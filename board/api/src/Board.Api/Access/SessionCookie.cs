using Board.Domain.Access;

namespace Board.Api.Access;

/// <summary>The cookie that keeps the session token away from the scripts of the page.</summary>
public sealed class SessionCookie(IHostEnvironment environment)
{
    /// <summary>The browser accepts this prefix only with <c>Secure</c>, path <c>/</c>, and no domain.</summary>
    public const string SecureName = "__Host-board_session";

    /// <summary>Development has no https, so the cookie has neither the prefix nor <c>Secure</c>.</summary>
    public const string LocalName = "board_session";

    private string Name => environment.IsDevelopment() ? LocalName : SecureName;

    public string? Read(HttpRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);

        return request.Cookies[Name] is { Length: > 0 } token ? token : null;
    }

    public void Write(HttpResponse response, string token)
    {
        ArgumentNullException.ThrowIfNull(response);

        response.Cookies.Append(Name, token, Create(Session.TotalLifetime));
    }

    public void Clear(HttpResponse response)
    {
        ArgumentNullException.ThrowIfNull(response);

        response.Cookies.Delete(Name, Create(maxAge: null));
    }

    private CookieOptions Create(TimeSpan? maxAge) => new()
    {
        HttpOnly = true,
        IsEssential = true,
        MaxAge = maxAge,
        Path = "/",
        SameSite = SameSiteMode.Lax,
        Secure = !environment.IsDevelopment(),
    };
}

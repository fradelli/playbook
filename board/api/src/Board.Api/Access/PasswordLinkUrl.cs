using Board.Api.Http;
using Board.Application.Access;

namespace Board.Api.Access;

internal static class PasswordLinkUrl
{
    /// <summary>The browser never sends the part after <c>#</c>, so no server log can have the token.</summary>
    public static string Create(AppOptions app, IssuedLink link) => $"{app.Origin}/set-password#token={link.Token}";
}

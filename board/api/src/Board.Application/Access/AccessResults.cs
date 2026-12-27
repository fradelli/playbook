using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>The account and the session of the current request.</summary>
public sealed record CurrentSession(Account Account, Guid SessionId);

/// <summary>A new link. The token exists only here and in the link that the administrator sends.</summary>
public sealed record IssuedLink(Account Account, string Token, DateTimeOffset ExpiresAt);

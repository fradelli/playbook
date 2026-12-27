namespace Board.Application.Access;

public sealed class SignOut(ISessionStore sessions, TimeProvider clock)
{
    public Task ExecuteAsync(Guid sessionId, CancellationToken cancellationToken) =>
        sessions.RevokeAsync(sessionId, clock.GetUtcNow(), cancellationToken);
}

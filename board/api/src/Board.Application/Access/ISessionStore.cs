using Board.Domain.Access;

namespace Board.Application.Access;

public interface ISessionStore
{
    /// <summary>Finds a session and its account, without a lock and without keeping them for a write.</summary>
    Task<(Session Session, Account Account)?> FindAsync(string tokenHash, CancellationToken cancellationToken);

    /// <summary>Reads the session again and stops every change of it until the end of the transaction.</summary>
    Task<Session?> LockAsync(Guid id, CancellationToken cancellationToken);

    /// <summary>Ends one open session at once.</summary>
    Task RevokeAsync(Guid id, DateTimeOffset now, CancellationToken cancellationToken);

    /// <summary>Ends every open session of the account at once.</summary>
    Task RevokeAllAsync(Guid accountId, DateTimeOffset now, CancellationToken cancellationToken);

    void Add(Session session);
}

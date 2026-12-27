using Board.Domain.Access;

namespace Board.Application.Access;

public interface ILinkStore
{
    /// <summary>Returns the account of a link, without a lock.</summary>
    Task<Guid?> FindAccountAsync(string tokenHash, CancellationToken cancellationToken);

    /// <summary>Reads a link and stops every change of it until the end of the transaction.</summary>
    Task<AccountLink?> LockAsync(string tokenHash, CancellationToken cancellationToken);

    /// <summary>Deletes the links of the account that nobody used.</summary>
    Task DeleteUnusedAsync(Guid accountId, CancellationToken cancellationToken);

    void Add(AccountLink link);
}

using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>
/// Reads and locks accounts. An operation that needs several locks takes them in this order, so two
/// operations never wait for each other: administrators, account, then link or session.
/// </summary>
public interface IAccountStore
{
    Task<IReadOnlyList<Account>> ListAsync(CancellationToken cancellationToken);

    Task<Account?> FindAsync(string username, CancellationToken cancellationToken);

    /// <summary>Reads the account and stops every change of it until the end of the transaction.</summary>
    Task<Account?> LockAsync(Guid id, CancellationToken cancellationToken);

    /// <summary>
    /// Returns the administrators who can sign in, and stops every change of them until the end of the
    /// transaction. Two operations at the same time can therefore not remove the last two.
    /// </summary>
    Task<IReadOnlyList<Account>> LockWorkingAdministratorsAsync(CancellationToken cancellationToken);

    /// <summary>Saves the account at once. Returns false when another account has the username.</summary>
    Task<bool> TryCreateAsync(Account account, CancellationToken cancellationToken);
}

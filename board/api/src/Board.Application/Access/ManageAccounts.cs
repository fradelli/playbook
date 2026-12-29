using Board.Application.Results;
using Board.Application.Transactions;
using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>What an administrator does with the accounts.</summary>
public sealed class ManageAccounts(
    IAccountStore accounts,
    ISessionStore sessions,
    LinkIssuer issuer,
    ITransaction transaction,
    TimeProvider clock)
{
    /// <param name="username">In the form of <see cref="Username"/>.</param>
    /// <param name="displayName">The name that the pages show.</param>
    /// <param name="role">What the account may do.</param>
    /// <param name="cancellationToken">Cancels the operation.</param>
    public Task<Result<IssuedLink>> CreateAsync(
        string username,
        string displayName,
        AccountRole role,
        CancellationToken cancellationToken) =>
        transaction.RunAsync<Result<IssuedLink>>(
            async () =>
            {
                var account = new Account(Guid.CreateVersion7(), username, displayName, role, clock.GetUtcNow());

                return await accounts.TryCreateAsync(account, cancellationToken)
                    ? await issuer.IssueAsync(account, cancellationToken)
                    : AccessErrors.UsernameTaken;
            },
            cancellationToken);

    public Task<Result<IssuedLink>> IssueLinkAsync(Guid id, CancellationToken cancellationToken) =>
        transaction.RunAsync<Result<IssuedLink>>(
            async () => await accounts.LockAsync(id, cancellationToken) switch
            {
                null => AccessErrors.AccountNotFound,
                { IsEnabled: false } => AccessErrors.AccountDisabled,
                var account => await issuer.IssueAsync(account, cancellationToken),
            },
            cancellationToken);

    public Task<Result<Account>> ChangeRoleAsync(Guid id, AccountRole role, CancellationToken cancellationToken) =>
        ChangeAsync(
            id,
            removesAdministrator: role != AccountRole.Admin,
            account =>
            {
                account.ChangeRole(role);

                return Task.CompletedTask;
            },
            cancellationToken);

    /// <summary>Also ends the sessions of the account.</summary>
    public Task<Result<Account>> DisableAsync(Guid id, CancellationToken cancellationToken) =>
        ChangeAsync(
            id,
            removesAdministrator: true,
            account =>
            {
                var now = clock.GetUtcNow();
                account.Disable(now);

                return sessions.RevokeAllAsync(account.Id, now, cancellationToken);
            },
            cancellationToken);

    /// <summary>The password still works. The sessions that ended stay closed.</summary>
    public Task<Result<Account>> EnableAsync(Guid id, CancellationToken cancellationToken) =>
        ChangeAsync(
            id,
            removesAdministrator: false,
            account =>
            {
                account.Enable();

                return Task.CompletedTask;
            },
            cancellationToken);

    private Task<Result<Account>> ChangeAsync(
        Guid id,
        bool removesAdministrator,
        Func<Account, Task> change,
        CancellationToken cancellationToken) =>
        transaction.RunAsync<Result<Account>>(
            async () =>
            {
                var administrators = removesAdministrator
                    ? await accounts.LockWorkingAdministratorsAsync(cancellationToken)
                    : [];

                if (await accounts.LockAsync(id, cancellationToken) is not { } account)
                {
                    return AccessErrors.AccountNotFound;
                }

                if (removesAdministrator
                    && account.IsWorkingAdministrator
                    && administrators.All(administrator => administrator.Id == id))
                {
                    return AccessErrors.LastAdministrator;
                }

                await change(account);

                return account;
            },
            cancellationToken);
}

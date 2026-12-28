using Board.Application.Results;
using Board.Application.Transactions;
using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>
/// Used on the server, when nobody can do it in the board: creates the first administrator, or gives a new
/// link to an administrator who lost the password or the link.
/// </summary>
public sealed class CreateAdministrator(
    IAccountStore accounts,
    ManageAccounts manage,
    ITransaction transaction)
{
    public async Task<Result<IssuedLink>> ExecuteAsync(
        string username,
        string displayName,
        CancellationToken cancellationToken)
    {
        if (await accounts.FindAsync(username, cancellationToken) is { Role: AccountRole.Admin } existing)
        {
            return await manage.IssueLinkAsync(existing.Id, cancellationToken);
        }

        var administrators = await transaction.RunAsync(
            () => accounts.LockWorkingAdministratorsAsync(cancellationToken),
            cancellationToken);

        return administrators.Count > 0
            ? AccessErrors.AdministratorExists
            : await manage.CreateAsync(username, displayName, AccountRole.Admin, cancellationToken);
    }
}

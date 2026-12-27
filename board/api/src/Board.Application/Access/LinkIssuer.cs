using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>Creates the link that sets a password. Call it inside a transaction that locked the account.</summary>
public sealed class LinkIssuer(ILinkStore links, TimeProvider clock)
{
    /// <summary>The new link replaces the ones that nobody used. The current password works until its use.</summary>
    public async Task<IssuedLink> IssueAsync(Account account, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(account);

        await links.DeleteUnusedAsync(account.Id, cancellationToken);
        var token = OpaqueToken.Create();
        var link = new AccountLink(
            Guid.CreateVersion7(),
            account.Id,
            LinkPurpose.SetPassword,
            OpaqueToken.Hash(token),
            clock.GetUtcNow());
        links.Add(link);

        return new IssuedLink(account, token, link.ExpiresAt);
    }
}

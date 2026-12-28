using Board.Application.Results;
using Board.Application.Transactions;
using Board.Domain.Access;

namespace Board.Application.Access;

public sealed class SignIn(
    IAccountStore accounts,
    ISessionStore sessions,
    IPasswordHasher passwords,
    IRateLimiter limiter,
    ITransaction transaction,
    TimeProvider clock)
{
    /// <summary>Returns the token of a new session.</summary>
    public async Task<Result<string>> ExecuteAsync(
        string username,
        string password,
        string address,
        CancellationToken cancellationToken)
    {
        // Text that cannot be a username is counted and checked like an unknown one.
        var normalized = Username.Normalize(username);
        var counted = normalized ?? username;

        // Counted before the check, so attempts at the same time cannot pass the limit.
        if (await limiter.CountAsync(RateLimit.SignInPerAddress, address, cancellationToken) is { } addressWait)
        {
            return AccessErrors.TooManyRequests(addressWait);
        }

        if (await limiter.CountAsync(RateLimit.SignInPerUsername, counted, cancellationToken) is { } usernameWait)
        {
            return AccessErrors.TooManyRequests(usernameWait);
        }

        var account = normalized is null ? null : await accounts.FindAsync(normalized, cancellationToken);
        var isCorrect = await passwords.VerifyAsync(password, account?.PasswordHash, cancellationToken);

        if (account is null || !isCorrect || !account.IsEnabled)
        {
            return AccessErrors.InvalidCredentials;
        }

        var result = await transaction.RunAsync(() => OpenAsync(account, cancellationToken), cancellationToken);

        if (result.IsSuccess)
        {
            await limiter.ReleaseAsync(RateLimit.SignInPerAddress, address, cancellationToken);
            await limiter.ReleaseAsync(RateLimit.SignInPerUsername, counted, cancellationToken);
        }

        return result;
    }

    /// <summary>The account may have been disabled, or got another password, while this one was checked.</summary>
    private async Task<Result<string>> OpenAsync(Account verified, CancellationToken cancellationToken)
    {
        var account = await accounts.LockAsync(verified.Id, cancellationToken);

        if (account is not { IsEnabled: true } || account.PasswordHash != verified.PasswordHash)
        {
            return AccessErrors.InvalidCredentials;
        }

        var token = OpaqueToken.Create();
        sessions.Add(new Session(Guid.CreateVersion7(), account.Id, OpaqueToken.Hash(token), clock.GetUtcNow()));

        return token;
    }
}

namespace Board.Application.Access;

public interface IPasswordHasher
{
    Task<string> HashAsync(string password, CancellationToken cancellationToken);

    /// <summary>
    /// Compares a password with a stored hash. Without a hash, it does the same work and returns false, so
    /// the duration does not tell that the account is missing.
    /// </summary>
    Task<bool> VerifyAsync(string password, string? passwordHash, CancellationToken cancellationToken);
}

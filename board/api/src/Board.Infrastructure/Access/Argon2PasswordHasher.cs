using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using Board.Application.Access;
using NSec.Cryptography;

namespace Board.Infrastructure.Access;

/// <summary>
/// Argon2id with the minimum that OWASP recommends. The result has the PHC form
/// <c>$argon2id$v=19$m=19456,t=2,p=1$salt$hash</c>, so a hash made with other parameters still works after
/// they change.
/// </summary>
internal sealed partial class Argon2PasswordHasher : IPasswordHasher, IDisposable
{
    private const int MemoryInKibibytes = 19_456;
    private const int Passes = 2;
    private const int SaltBytes = 16;
    private const int HashBytes = 32;

    private static readonly byte[] _missingAccountSalt = new byte[SaltBytes];

    // Each check takes 19 MiB, so many requests at the same time wait instead of using all the memory.
    private readonly SemaphoreSlim _slots = new(Math.Max(2, Environment.ProcessorCount));

    public async Task<string> HashAsync(string password, CancellationToken cancellationToken)
    {
        var salt = RandomNumberGenerator.GetBytes(SaltBytes);
        var hash = await DeriveAsync(password, salt, MemoryInKibibytes, Passes, cancellationToken);

        return string.Create(
            CultureInfo.InvariantCulture,
            $"$argon2id$v=19$m={MemoryInKibibytes},t={Passes},p=1${Encode(salt)}${Encode(hash)}");
    }

    public async Task<bool> VerifyAsync(string password, string? passwordHash, CancellationToken cancellationToken)
    {
        if (passwordHash is null)
        {
            await DeriveAsync(password, _missingAccountSalt, MemoryInKibibytes, Passes, cancellationToken);

            return false;
        }

        if (Format().Match(passwordHash) is not { Success: true } match)
        {
            throw new FormatException("A stored password hash is not in the expected form.");
        }

        var hash = await DeriveAsync(
            password,
            Decode(match.Groups["salt"].Value),
            long.Parse(match.Groups["memory"].Value, CultureInfo.InvariantCulture),
            long.Parse(match.Groups["passes"].Value, CultureInfo.InvariantCulture),
            cancellationToken);

        return CryptographicOperations.FixedTimeEquals(hash, Decode(match.Groups["hash"].Value));
    }

    public void Dispose() => _slots.Dispose();

    private async Task<byte[]> DeriveAsync(
        string password,
        byte[] salt,
        long memory,
        long passes,
        CancellationToken cancellationToken)
    {
        await _slots.WaitAsync(cancellationToken);

        try
        {
            var algorithm = PasswordBasedKeyDerivationAlgorithm.Argon2id(new Argon2Parameters
            {
                DegreeOfParallelism = 1,
                MemorySize = memory,
                NumberOfPasses = passes,
            });

            return algorithm.DeriveBytes(Encoding.UTF8.GetBytes(password), salt, HashBytes);
        }
        finally
        {
            _slots.Release();
        }
    }

    // The PHC form uses base64 without padding.
    private static string Encode(byte[] bytes) => Convert.ToBase64String(bytes).TrimEnd('=');

    private static byte[] Decode(string text) =>
        Convert.FromBase64String(text.PadRight((text.Length + 3) / 4 * 4, '='));

    [GeneratedRegex(
        @"^\$argon2id\$v=19\$m=(?<memory>\d+),t=(?<passes>\d+),p=1\$(?<salt>[A-Za-z0-9+/]+)\$(?<hash>[A-Za-z0-9+/]+)\z",
        RegexOptions.CultureInvariant)]
    private static partial Regex Format();
}

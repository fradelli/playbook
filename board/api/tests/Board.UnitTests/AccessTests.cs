using Board.Domain.Access;
using Board.Infrastructure.Access;

namespace Board.UnitTests;

public sealed class AccessTests
{
    [Theory]
    [InlineData(" Ana.Silva ", "ana.silva")]
    [InlineData("a-1", "a-1")]
    [InlineData("an", null)]
    [InlineData(".ana", null)]
    [InlineData("ana silva", null)]
    [InlineData("joão", null)]
    [InlineData("ana\n", "ana")]
    [InlineData("ana\nsilva", null)]
    [InlineData("abcdefghijklmnopqrstuvwxyz0123456", null)]
    public void Username_has_one_form(string text, string? expected) =>
        Assert.Equal(expected, Username.Normalize(text));

    [Fact]
    public async Task Password_hash_names_its_parameters_and_never_repeats()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        using var hasher = new Argon2PasswordHasher();
        var first = await hasher.HashAsync("senha com acentuação", cancellationToken);
        var second = await hasher.HashAsync("senha com acentuação", cancellationToken);

        Assert.StartsWith("$argon2id$v=19$m=19456,t=2,p=1$", first, StringComparison.Ordinal);
        Assert.NotEqual(first, second);
        Assert.True(await hasher.VerifyAsync("senha com acentuação", first, cancellationToken));
        Assert.False(await hasher.VerifyAsync("senha com acentuacao", first, cancellationToken));
        Assert.False(await hasher.VerifyAsync("senha com acentuação", null, cancellationToken));
    }

    /// <summary>
    /// The hash comes from another implementation, so it proves the algorithm and also that a hash with older
    /// parameters still works.
    /// </summary>
    [Fact]
    public async Task Hash_of_another_implementation_is_verified()
    {
        const string Hash =
            "$argon2id$v=19$m=8192,t=3,p=1$MDEyMzQ1Njc4OWFiY2RlZg$PPOYAFTNbkGGbiFjnuZgOWJHoWu2tjyWanm9YZifRrc";
        using var hasher = new Argon2PasswordHasher();

        Assert.True(await hasher.VerifyAsync("password", Hash, TestContext.Current.CancellationToken));
        Assert.False(await hasher.VerifyAsync("Password", Hash, TestContext.Current.CancellationToken));
    }

    [Fact]
    public void Session_never_passes_its_total_limit()
    {
        var start = new DateTimeOffset(2026, 1, 1, 0, 0, 0, TimeSpan.Zero);
        var session = new Session(Guid.NewGuid(), Guid.NewGuid(), "hash", start);

        Assert.False(session.NeedsExtension(start + TimeSpan.FromHours(23)));
        Assert.True(session.NeedsExtension(start + TimeSpan.FromHours(24)));

        session.Extend(start + TimeSpan.FromDays(80));

        Assert.True(session.IsActive(start + TimeSpan.FromDays(89)));
        Assert.False(session.IsActive(start + TimeSpan.FromDays(90)));
    }
}

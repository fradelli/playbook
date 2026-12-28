using System.Net;
using Board.Domain.Access;
using Board.Infrastructure.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Board.IntegrationTests;

public sealed class PasswordLinkTests(PostgresFixture postgres)
{
    private const string NewPassword = "another good password";

    [Fact]
    public async Task Link_sets_a_password_once_also_at_the_same_time()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, token) = await client.CreateAccountAsync("ana", AccountRole.Member);

        var answers = await Task.WhenAll(Enumerable.Range(0, 5)
            .Select(number => client.SetPasswordAsync(token, $"{NewPassword} {number}")));

        Assert.Single(answers, answer => answer.StatusCode == HttpStatusCode.NoContent);

        foreach (var refused in answers.Where(answer => answer.StatusCode != HttpStatusCode.NoContent))
        {
            await ErrorTests.AssertProblem(refused, HttpStatusCode.Conflict, "link_already_used");
        }

        var winner = Array.FindIndex(answers, answer => answer.StatusCode == HttpStatusCode.NoContent);
        await client.SignInAsync("ana", $"{NewPassword} {winner}");
    }

    [Fact]
    public async Task Expired_and_unknown_links_set_no_password()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, token) = await client.CreateAccountAsync("ana", AccountRole.Member);
        factory.Clock.Advance(AccountLink.Lifetime);

        using var expired = await client.SetPasswordAsync(token, NewPassword);
        using var unknown = await client.SetPasswordAsync(new string('x', 43), NewPassword);

        await ErrorTests.AssertProblem(expired, HttpStatusCode.Gone, "link_expired");
        await ErrorTests.AssertProblem(unknown, HttpStatusCode.Unauthorized, "invalid_link");
        using var signIn = await client.TrySignInAsync("ana", NewPassword);
        Assert.Equal(HttpStatusCode.Unauthorized, signIn.StatusCode);
    }

    [Fact]
    public async Task New_password_ends_the_sessions_and_the_old_password()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);
        var (id, session) = await client.CreateSignedInAsync("ana", AccountRole.Member);
        var replaced = await CreateLinkAsync(client, admin, id);
        var token = await CreateLinkAsync(client, admin, id);

        // Until the link is used, nothing changes for the user.
        Assert.Equal(HttpStatusCode.OK, await client.GetSessionStatusAsync(session));
        using var old = await client.SetPasswordAsync(replaced, NewPassword);
        await ErrorTests.AssertProblem(old, HttpStatusCode.Unauthorized, "invalid_link");

        using var set = await client.SetPasswordAsync(token, NewPassword);

        Assert.Equal(HttpStatusCode.NoContent, set.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(session));
        Assert.Equal(HttpStatusCode.OK, await client.GetSessionStatusAsync(admin));
        using var oldPassword = await client.TrySignInAsync("ana", AccessClient.Password);
        Assert.Equal(HttpStatusCode.Unauthorized, oldPassword.StatusCode);
        await client.SignInAsync("ana", NewPassword);
    }

    [Theory]
    [InlineData("eleven char", "validation_error")]
    [InlineData("ana.silva2026", "weak_password")]
    public async Task Refused_password_does_not_use_the_link(string password, string code)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, token) = await client.CreateAccountAsync("ana.silva", AccountRole.Member);

        using var refused = await client.SetPasswordAsync(token, password);
        await ErrorTests.AssertProblem(refused, HttpStatusCode.BadRequest, code);

        using var accepted = await client.SetPasswordAsync(token, NewPassword);
        Assert.Equal(HttpStatusCode.NoContent, accepted.StatusCode);
    }

    [Fact]
    public async Task Link_uses_are_limited_by_address()
    {
        await using var factory = await postgres.CreateApiAsync(("Access:Limits:UseLinkPerAddress:Permits", "1"));
        using var client = new AccessClient(factory);

        using var first = await client.SetPasswordAsync(new string('x', 43), NewPassword);
        using var second = await client.SetPasswordAsync(new string('y', 43), NewPassword);

        Assert.Equal(HttpStatusCode.Unauthorized, first.StatusCode);
        await ErrorTests.AssertProblem(second, HttpStatusCode.TooManyRequests, "rate_limited");
    }

    [Fact]
    public async Task Cleaning_deletes_only_what_ended()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        await client.CreateSignedInAsync("old", AccountRole.Reader);
        using var failed = await client.TrySignInAsync("old", "a wrong password");
        factory.Clock.Advance(Session.TotalLifetime);
        var (_, session) = await client.CreateSignedInAsync("new", AccountRole.Reader);

        await factory.Services.GetRequiredService<ExpiredDataCleaner>()
            .CleanAsync(TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.OK, await client.GetSessionStatusAsync(session));
        await using var scope = factory.Services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
        Assert.Equal(1, await context.Set<Session>().CountAsync(TestContext.Current.CancellationToken));
        Assert.Equal(1, await context.Set<AccountLink>().CountAsync(TestContext.Current.CancellationToken));
        Assert.Equal(2, await context.Set<Account>().CountAsync(TestContext.Current.CancellationToken));
    }

    private static async Task<string> CreateLinkAsync(AccessClient client, string admin, Guid id)
    {
        using var response = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{id}/password-link", admin);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        return AccessClient.GetToken(await AccessClient.ReadAsync(response));
    }
}

using System.Net;
using System.Text.Json;
using Board.Domain.Access;

namespace Board.IntegrationTests;

public sealed class SignInTests(PostgresFixture postgres)
{
    [Fact]
    public async Task Session_cookie_is_protected_and_opens_the_account()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (id, token) = await client.CreateAccountAsync("ana.silva", AccountRole.Member);
        using var set = await client.SetPasswordAsync(token, AccessClient.Password);

        using var response = await client.TrySignInAsync(" Ana.Silva ", AccessClient.Password);
        var cookie = AccessClient.GetCookie(response);

        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        Assert.Contains("httponly", cookie, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("secure", cookie, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("samesite=lax", cookie, StringComparison.OrdinalIgnoreCase);

        using var session = await client.SendAsync(
            HttpMethod.Get,
            "/api/auth/session",
            cookie.Split(';')[0].Split('=', 2)[1]);
        var account = await AccessClient.ReadAsync(session);
        Assert.Equal(id, account.GetProperty("accountId").GetGuid());
        Assert.Equal("ana.silva", account.GetProperty("username").GetString());
        Assert.Equal("member", account.GetProperty("role").GetString());
    }

    [Fact]
    public async Task Every_refusal_of_the_credentials_has_the_same_answer()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        await client.CreateSignedInAsync("known", AccountRole.Admin);
        var (disabled, _) = await client.CreateSignedInAsync("disabled", AccountRole.Member);
        await client.CreateAccountAsync("no-password", AccountRole.Member);
        var admin = await client.SignInAsync("known");
        using var disable = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{disabled}/disable", admin);
        Assert.Equal(HttpStatusCode.OK, disable.StatusCode);

        var answers = new HashSet<string>
        {
            await GetRefusalAsync(client, "unknown", AccessClient.Password),
            await GetRefusalAsync(client, "not a username!", AccessClient.Password),
            await GetRefusalAsync(client, "known", "a wrong password"),
            await GetRefusalAsync(client, "disabled", AccessClient.Password),
            await GetRefusalAsync(client, "no-password", AccessClient.Password),
        };

        Assert.Single(answers);
    }

    [Fact]
    public async Task Sign_out_ends_only_the_session_in_use()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, first) = await client.CreateSignedInAsync("ana", AccountRole.Reader);
        var second = await client.SignInAsync("ana");

        using var signOut = await client.SendAsync(HttpMethod.Post, "/api/auth/sign-out", first);

        Assert.Equal(HttpStatusCode.NoContent, signOut.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(first));
        Assert.Equal(HttpStatusCode.OK, await client.GetSessionStatusAsync(second));
    }

    [Fact]
    public async Task Session_ends_after_30_days_without_use_and_90_days_in_total()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, idle) = await client.CreateSignedInAsync("ana", AccountRole.Reader);
        var used = await client.SignInAsync("ana");

        foreach (var day in new[] { 25, 50, 75, 89 })
        {
            factory.Clock.Advance(TimeSpan.FromDays(day == 89 ? 14 : 25));
            Assert.Equal(HttpStatusCode.OK, await client.GetSessionStatusAsync(used));
        }

        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(idle));

        factory.Clock.Advance(TimeSpan.FromDays(1));
        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(used));
    }

    [Fact]
    public async Task Failed_sign_ins_are_limited_by_username_and_a_success_does_not_count()
    {
        await using var factory = await postgres.CreateApiAsync(("Access:Limits:SignInPerUsername:Permits", "2"));
        using var client = new AccessClient(factory);
        await client.CreateSignedInAsync("ana", AccountRole.Reader);

        for (var count = 0; count < 3; count++)
        {
            await client.SignInAsync("ana");
        }

        await GetRefusalAsync(client, "ana", "a wrong password");
        await GetRefusalAsync(client, "ANA", "a wrong password");
        using var limited = await client.TrySignInAsync("ana", AccessClient.Password);
        await ErrorTests.AssertProblem(limited, HttpStatusCode.TooManyRequests, "rate_limited");
        Assert.InRange(limited.Headers.RetryAfter!.Delta!.Value, TimeSpan.FromSeconds(1), TimeSpan.FromMinutes(15));

        // An unknown username is limited in the same way, so the limit tells nothing.
        await GetRefusalAsync(client, "unknown", "a wrong password");
        await GetRefusalAsync(client, "unknown", "a wrong password");
        using var unknown = await client.TrySignInAsync("unknown", "a wrong password");
        Assert.Equal(HttpStatusCode.TooManyRequests, unknown.StatusCode);

        factory.Clock.Advance(TimeSpan.FromMinutes(15));
        await client.SignInAsync("ana");
    }

    [Fact]
    public async Task Failed_sign_ins_are_limited_by_address_also_at_the_same_time()
    {
        await using var factory = await postgres.CreateApiAsync(("Access:Limits:SignInPerAddress:Permits", "3"));
        using var client = new AccessClient(factory);

        var answers = await Task.WhenAll(Enumerable.Range(0, 8)
            .Select(number => client.TrySignInAsync($"user-{number}", "a wrong password")));

        Assert.Equal(3, answers.Count(answer => answer.StatusCode == HttpStatusCode.Unauthorized));
        Assert.Equal(5, answers.Count(answer => answer.StatusCode == HttpStatusCode.TooManyRequests));
    }

    [Fact]
    public async Task Logs_have_no_password_token_or_link()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);
        using var created = await client.SendAsync(
            HttpMethod.Post,
            "/api/accounts",
            admin,
            new { username = "ana", displayName = "Ana", role = "member" });
        var link = AccessClient.GetToken((await AccessClient.ReadAsync(created)).GetProperty("link"));
        using var tooShort = await client.SetPasswordAsync(link, "short-one");
        using var set = await client.SetPasswordAsync(link, "a password of ana");
        using var again = await client.SetPasswordAsync(link, "a password of ana");
        using var wrong = await client.TrySignInAsync("ana", "a wrong password");
        var session = await client.SignInAsync("ana", "a password of ana");
        using var signOut = await client.SendAsync(HttpMethod.Post, "/api/auth/sign-out", session);
        using var ended = await client.SendAsync(HttpMethod.Get, "/api/auth/session", session);

        Assert.Equal(HttpStatusCode.NoContent, set.StatusCode);
        Assert.Contains(factory.Logs, line => line.Contains("/api/auth/sign-in", StringComparison.Ordinal));

        foreach (var secret in new[]
        {
            AccessClient.Password, admin, link, "short-one", "a password of ana", "a wrong password", session,
            "set-password#",
        })
        {
            Assert.DoesNotContain(factory.Logs, line => line.Contains(secret, StringComparison.Ordinal));
        }
    }

    /// <summary>Returns the answer without the request ID, which is always different.</summary>
    private static async Task<string> GetRefusalAsync(AccessClient client, string username, string password)
    {
        using var response = await client.TrySignInAsync(username, password);
        var body = await ErrorTests.AssertProblem(response, HttpStatusCode.Unauthorized, "invalid_credentials");
        Assert.False(response.Headers.Contains("Set-Cookie"));

        return string.Join('\n', JsonSerializer.Deserialize<JsonElement>(body).EnumerateObject()
            .Where(property => property.Name != "requestId")
            .Select(property => $"{property.Name}: {property.Value}"));
    }
}

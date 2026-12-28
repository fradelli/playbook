using System.Net;
using Board.Api.Access;
using Board.Domain.Access;

namespace Board.IntegrationTests;

public sealed class AccountTests(PostgresFixture postgres)
{
    [Fact]
    public async Task Administrator_creates_an_account_that_signs_in_with_its_link()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);

        using var created = await CreateAsync(client, admin, "Ana.Silva");
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var body = await AccessClient.ReadAsync(created);
        Assert.Equal("ana.silva", body.GetProperty("account").GetProperty("username").GetString());
        Assert.False(body.GetProperty("account").GetProperty("hasPassword").GetBoolean());

        using var set = await client.SetPasswordAsync(
            AccessClient.GetToken(body.GetProperty("link")),
            AccessClient.Password);
        await client.SignInAsync("ana.silva");

        using var list = await client.SendAsync(HttpMethod.Get, "/api/accounts", admin);
        var text = (await AccessClient.ReadAsync(list)).GetRawText();
        Assert.Contains("\"username\":\"ana.silva\"", text, StringComparison.Ordinal);
        Assert.DoesNotContain("argon2id", text, StringComparison.Ordinal);
    }

    [Fact]
    public async Task Taken_or_invalid_username_creates_no_account()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);

        using var taken = await CreateAsync(client, admin, "ADMIN");
        using var invalid = await CreateAsync(client, admin, "ana silva");

        await ErrorTests.AssertProblem(taken, HttpStatusCode.Conflict, "username_taken");
        await ErrorTests.AssertProblem(invalid, HttpStatusCode.BadRequest, "validation_error");
    }

    [Fact]
    public async Task Disabling_an_account_ends_its_sessions_and_stops_its_link()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);
        var (id, first) = await client.CreateSignedInAsync("ana", AccountRole.Member);
        var second = await client.SignInAsync("ana");
        using var link = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{id}/password-link", admin);
        var token = AccessClient.GetToken(await AccessClient.ReadAsync(link));

        using var disable = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{id}/disable", admin);

        Assert.Equal(HttpStatusCode.OK, disable.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(first));
        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(second));
        using var use = await client.SetPasswordAsync(token, AccessClient.Password);
        await ErrorTests.AssertProblem(use, HttpStatusCode.Unauthorized, "invalid_link");
        using var another = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{id}/password-link", admin);
        await ErrorTests.AssertProblem(another, HttpStatusCode.Conflict, "account_disabled");

        // The old sessions stay closed after the account comes back.
        using var enable = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{id}/enable", admin);
        Assert.Equal(HttpStatusCode.OK, enable.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, await client.GetSessionStatusAsync(first));
        await client.SignInAsync("ana");
    }

    [Fact]
    public async Task New_role_counts_at_the_next_request()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);
        var (id, session) = await client.CreateSignedInAsync("ana", AccountRole.Member);

        using var change = await ChangeRoleAsync(client, admin, id, "reader");
        using var write = await client.SendAsync(HttpMethod.Post, "/api/test/plain", session);

        Assert.Equal(HttpStatusCode.OK, change.StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, write.StatusCode);
    }

    [Fact]
    public async Task Last_administrator_who_can_sign_in_stays()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (id, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);

        // Without a password, this one could not manage the board.
        await client.CreateAccountAsync("not-ready", AccountRole.Admin);

        using var demote = await ChangeRoleAsync(client, admin, id, "member");
        using var disable = await client.SendAsync(HttpMethod.Post, $"/api/accounts/{id}/disable", admin);

        await ErrorTests.AssertProblem(demote, HttpStatusCode.UnprocessableEntity, "last_administrator");
        await ErrorTests.AssertProblem(disable, HttpStatusCode.UnprocessableEntity, "last_administrator");
        Assert.Equal(HttpStatusCode.OK, await client.GetSessionStatusAsync(admin));
    }

    [Fact]
    public async Task Administrators_who_leave_at_the_same_time_never_leave_the_board_without_one()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var administrators = new List<(Guid Id, string Session)>();

        for (var number = 0; number < 5; number++)
        {
            administrators.Add(await client.CreateSignedInAsync($"admin-{number}", AccountRole.Admin));
        }

        var answers = await Task.WhenAll(administrators
            .Select(administrator => ChangeRoleAsync(client, administrator.Session, administrator.Id, "member")));

        Assert.Equal(4, answers.Count(answer => answer.StatusCode == HttpStatusCode.OK));
        Assert.Equal(1, answers.Count(answer => answer.StatusCode == HttpStatusCode.UnprocessableEntity));
    }

    [Fact]
    public async Task Unknown_account_is_not_found()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, admin) = await client.CreateSignedInAsync("admin", AccountRole.Admin);

        foreach (var operation in new[] { "password-link", "disable", "enable" })
        {
            using var response = await client.SendAsync(
                HttpMethod.Post,
                $"/api/accounts/{Guid.CreateVersion7()}/{operation}",
                admin);

            await ErrorTests.AssertProblem(response, HttpStatusCode.NotFound, "account_not_found");
        }
    }

    [Fact]
    public async Task Command_creates_the_first_administrator_and_later_only_recovers_one()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);

        Assert.Equal(1, (await RunCommandAsync(factory, "no", "Name")).ExitCode);
        Assert.Equal(1, (await RunCommandAsync(factory, "owner", " ")).ExitCode);

        // Until the link is used, the command can run again and replaces the link.
        await RunCommandAsync(factory, "owner", "Owner");
        var (exitCode, output) = await RunCommandAsync(factory, "owner", "Owner");
        Assert.Equal(0, exitCode);
        using var set = await client.SetPasswordAsync(output.Trim().Split("#token=")[1], AccessClient.Password);
        Assert.Equal(HttpStatusCode.NoContent, set.StatusCode);
        var session = await client.SignInAsync("owner");
        using var list = await client.SendAsync(HttpMethod.Get, "/api/accounts", session);
        Assert.Equal(1, (await AccessClient.ReadAsync(list)).GetArrayLength());

        var (refused, reason) = await RunCommandAsync(factory, "another", "Another");
        Assert.Equal(1, refused);
        Assert.Contains("already has an administrator", reason, StringComparison.Ordinal);

        Assert.Equal(0, (await RunCommandAsync(factory, "owner", "Owner")).ExitCode);
    }

    private static async Task<(int ExitCode, string Output)> RunCommandAsync(
        ApiFactory factory,
        string username,
        string displayName)
    {
        using var input = new StringReader($"{username}\n{displayName}\n");
        await using var output = new StringWriter();
        var exitCode = await CreateAdministratorCommand.RunAsync(factory.Services, input, output);

        return (exitCode, output.ToString());
    }

    private static Task<HttpResponseMessage> CreateAsync(AccessClient client, string session, string username) =>
        client.SendAsync(
            HttpMethod.Post,
            "/api/accounts",
            session,
            new { username, displayName = "Someone", role = "member" });

    private static Task<HttpResponseMessage> ChangeRoleAsync(
        AccessClient client,
        string session,
        Guid id,
        string role) =>
        client.SendAsync(HttpMethod.Put, $"/api/accounts/{id}/role", session, new { role });
}

using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Board.Application.Access;
using Board.Domain.Access;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace Board.IntegrationTests;

/// <summary>A browser that keeps no cookie, so each test chooses the session that it sends.</summary>
internal sealed class AccessClient(ApiFactory factory) : IDisposable
{
    public const string CookieName = "__Host-board_session";
    public const string Password = "correct horse battery";

    private readonly HttpClient _http =
        factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false, HandleCookies = false });

    private static CancellationToken Cancellation => TestContext.Current.CancellationToken;

    public void Dispose() => _http.Dispose();

    /// <summary>Creates an account and returns its ID and the token of its link.</summary>
    public async Task<(Guid Id, string Token)> CreateAccountAsync(string username, AccountRole role)
    {
        await using var scope = factory.Services.CreateAsyncScope();
        var result = await scope.ServiceProvider.GetRequiredService<ManageAccounts>()
            .CreateAsync(username, $"Name of {username}", role, Cancellation);

        Assert.True(result.IsSuccess);

        return (result.Value.Account.Id, result.Value.Token);
    }

    /// <summary>Creates an account with <see cref="Password"/>, signs in, and returns its ID and session.</summary>
    public async Task<(Guid Id, string Session)> CreateSignedInAsync(string username, AccountRole role)
    {
        var (id, token) = await CreateAccountAsync(username, role);
        using var set = await SetPasswordAsync(token, Password);
        Assert.Equal(HttpStatusCode.NoContent, set.StatusCode);

        return (id, await SignInAsync(username));
    }

    /// <summary>Signs in with success and returns the token of the session cookie.</summary>
    public async Task<string> SignInAsync(string username, string password = Password)
    {
        using var response = await TrySignInAsync(username, password);
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);

        return GetCookie(response).Split(';')[0][(CookieName.Length + 1)..];
    }

    public Task<HttpResponseMessage> TrySignInAsync(string username, string password) =>
        SendAsync(HttpMethod.Post, "/api/auth/sign-in", body: new { username, password });

    public Task<HttpResponseMessage> SetPasswordAsync(string token, string password) =>
        SendAsync(HttpMethod.Post, "/api/auth/set-password", body: new { token, password });

    public async Task<HttpStatusCode> GetSessionStatusAsync(string session)
    {
        using var response = await SendAsync(HttpMethod.Get, "/api/auth/session", session);

        return response.StatusCode;
    }

    public async Task<HttpResponseMessage> SendAsync(
        HttpMethod method,
        string path,
        string? session = null,
        object? body = null)
    {
        using var request = new HttpRequestMessage(method, path);

        if (session is not null)
        {
            request.Headers.Add("Cookie", $"{CookieName}={session}");
        }

        if (body is not null)
        {
            request.Content = JsonContent.Create(body);
        }

        return await _http.SendAsync(request, Cancellation);
    }

    public static string GetCookie(HttpResponseMessage response) =>
        response.Headers.GetValues("Set-Cookie").Single(cookie => cookie.StartsWith(CookieName, StringComparison.Ordinal));

    public static Task<JsonElement> ReadAsync(HttpResponseMessage response) =>
        response.Content.ReadFromJsonAsync<JsonElement>(Cancellation);

    /// <summary>Returns the token of a link that the API answered.</summary>
    public static string GetToken(JsonElement link)
    {
        var url = link.GetProperty("url").GetString()!;
        Assert.StartsWith($"{ApiFactory.AppOrigin}/set-password#token=", url, StringComparison.Ordinal);

        return url[(url.IndexOf('=', StringComparison.Ordinal) + 1)..];
    }
}

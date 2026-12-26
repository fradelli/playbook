using Microsoft.Extensions.Options;

namespace Board.Api.Http;

/// <summary>Names the variable that is wrong and never its value.</summary>
internal sealed class AppOptionsValidator(IHostEnvironment environment) : IValidateOptions<AppOptions>
{
    public ValidateOptionsResult Validate(string? name, AppOptions options)
    {
        var isValid = Uri.TryCreate(options.Origin, UriKind.Absolute, out var url)
            && url.GetLeftPart(UriPartial.Authority) == options.Origin
            && (url.Scheme == Uri.UriSchemeHttps || (environment.IsDevelopment() && url.Scheme == Uri.UriSchemeHttp));

        return isValid
            ? ValidateOptionsResult.Success
            : ValidateOptionsResult.Fail(
                "App__Origin must be an origin without path, with https outside development.");
    }
}

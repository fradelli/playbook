using System.Text;
using Board.Application.Access;
using Microsoft.Extensions.Options;

namespace Board.Infrastructure.Access;

/// <summary>Names the variable that is wrong and never its value, which can be the secret.</summary>
public sealed class AccessOptionsValidator : IValidateOptions<AccessOptions>
{
    private const int MinimumSecretBytes = 32;

    public ValidateOptionsResult Validate(string? name, AccessOptions options)
    {
        ArgumentNullException.ThrowIfNull(options);

        var failures = new List<string>();

        if (Encoding.UTF8.GetByteCount(options.RateLimitSecret) < MinimumSecretBytes)
        {
            failures.Add($"Access__RateLimitSecret must have at least {MinimumSecretBytes} characters.");
        }

        foreach (var limit in Enum.GetValues<RateLimit>())
        {
            if (options.Limits.Get(limit) is not { Permits: > 0, Window: var window } || window <= TimeSpan.Zero)
            {
                failures.Add($"Access__Limits__{limit} needs Permits and Window above zero.");
            }
        }

        return failures.Count == 0 ? ValidateOptionsResult.Success : ValidateOptionsResult.Fail(failures);
    }
}

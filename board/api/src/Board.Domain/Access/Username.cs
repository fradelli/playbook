using System.Text.RegularExpressions;

namespace Board.Domain.Access;

/// <summary>The one form in which a username is stored and searched, so letter case never matters.</summary>
public static partial class Username
{
    public const int MaximumLength = 32;

    /// <summary>Returns null when the text cannot be a username.</summary>
    public static string? Normalize(string text)
    {
        ArgumentNullException.ThrowIfNull(text);

        var username = text.Trim().ToLowerInvariant();

        return Pattern().IsMatch(username) ? username : null;
    }

    [GeneratedRegex(@"^[a-z0-9][a-z0-9._-]{2,31}\z", RegexOptions.CultureInvariant)]
    private static partial Regex Pattern();
}

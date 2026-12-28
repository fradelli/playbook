namespace Board.Application.Errors;

/// <summary>An expected failure of a use case.</summary>
/// <param name="Kind">Decides the HTTP status.</param>
/// <param name="Code">Public code from <see cref="ErrorCodes"/> or from the feature.</param>
/// <param name="Message">Text for developers, without personal data.</param>
/// <param name="RetryAfter">How long the caller must wait, when a limit is over.</param>
/// <param name="ItemKeys">The IDs of the items that cause the refusal.</param>
public sealed record ApplicationError(
    ErrorKind Kind,
    string Code,
    string Message,
    TimeSpan? RetryAfter = null,
    IReadOnlyList<string>? ItemKeys = null);

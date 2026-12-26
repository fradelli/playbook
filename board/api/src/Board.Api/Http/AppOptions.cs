namespace Board.Api.Http;

internal sealed class AppOptions
{
    public const string SectionName = "App";

    /// <summary>The address of the page, such as <c>https://board.example.com</c>.</summary>
    public string Origin { get; init; } = string.Empty;
}

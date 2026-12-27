using System.Reflection;

namespace Board.UnitTests;

public sealed class ArchitectureTests
{
    [Theory]
    [InlineData("Board.Domain")]
    [InlineData("Board.Application", "Board.Domain")]
    [InlineData("Board.Infrastructure", "Board.Application", "Board.Domain")]
    public void Layer_references_only_the_layers_below(string layer, params string[] allowed)
    {
        var references = References(layer).Where(name => name.StartsWith("Board.", StringComparison.Ordinal));

        Assert.Empty(references.Except(allowed));
    }

    [Theory]
    [InlineData("Board.Domain")]
    [InlineData("Board.Application")]
    public void Inner_layer_references_no_web_contract_or_database_package(string layer)
    {
        string[] forbidden = ["Microsoft.AspNetCore", "Microsoft.EntityFrameworkCore", "Microsoft.OpenApi", "Npgsql"];

        Assert.DoesNotContain(
            References(layer),
            name => forbidden.Any(prefix => name.StartsWith(prefix, StringComparison.Ordinal)));
    }

    private static IEnumerable<string> References(string assembly) =>
        Assembly.Load(assembly).GetReferencedAssemblies().Select(reference => reference.Name!);
}

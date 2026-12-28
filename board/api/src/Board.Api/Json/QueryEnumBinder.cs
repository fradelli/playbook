using System.Text.Json;
using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace Board.Api.Json;

/// <summary>Reads an enum of the address with the same names that the JSON uses, such as <c>in_progress</c>.</summary>
internal sealed class QueryEnumBinder(Type type) : IModelBinder
{
    private readonly Dictionary<string, object> _values = Enum.GetValues(type).Cast<object>()
        .ToDictionary(value => JsonNamingPolicy.SnakeCaseLower.ConvertName(value.ToString()!));

    public Task BindModelAsync(ModelBindingContext bindingContext)
    {
        var text = bindingContext.ValueProvider.GetValue(bindingContext.ModelName).FirstValue;

        if (string.IsNullOrEmpty(text))
        {
            return Task.CompletedTask;
        }

        if (_values.TryGetValue(text, out var value))
        {
            bindingContext.Result = ModelBindingResult.Success(value);
        }
        else
        {
            bindingContext.ModelState.TryAddModelError(
                bindingContext.ModelName,
                $"Use one of these values: {string.Join(", ", _values.Keys)}.");
        }

        return Task.CompletedTask;
    }
}

internal sealed class QueryEnumBinderProvider : IModelBinderProvider
{
    public IModelBinder? GetBinder(ModelBinderProviderContext context) =>
        context.Metadata.UnderlyingOrModelType.IsEnum && context.BindingInfo.BindingSource == BindingSource.Query
            ? new QueryEnumBinder(context.Metadata.UnderlyingOrModelType)
            : null;
}

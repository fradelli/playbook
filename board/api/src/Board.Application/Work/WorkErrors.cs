using Board.Application.Errors;

namespace Board.Application.Work;

public static class WorkErrors
{
    public static ApplicationError ItemNotFound { get; } =
        new(ErrorKind.NotFound, "work_item_not_found", "No item has this ID.");
}

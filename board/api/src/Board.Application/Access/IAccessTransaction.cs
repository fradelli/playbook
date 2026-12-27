namespace Board.Application.Access;

public interface IAccessTransaction
{
    /// <summary>
    /// Saves and commits the changes of <paramref name="work"/>, also when it returns an expected error.
    /// An exception undoes them.
    /// </summary>
    Task<T> RunAsync<T>(Func<Task<T>> work, CancellationToken cancellationToken);
}

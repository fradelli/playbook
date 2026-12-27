namespace Board.Domain.Access;

/// <summary>What an account may do. Each role may also do everything that the ones before it may.</summary>
public enum AccountRole
{
    Reader,
    Member,
    Admin,
}

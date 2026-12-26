using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Board.Infrastructure.Persistence.Migrations
{
    /// <summary>
    /// Starts the history of the <c>board</c> schema, which <c>database/setup-roles.sql</c> creates.
    /// The running API may read this history, to compare versions, and never change it.
    /// </summary>
    public partial class CreateBoardSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(
                "REVOKE INSERT, UPDATE, DELETE ON board.__ef_migrations_history FROM board_runtime;");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(
                "GRANT INSERT, UPDATE, DELETE ON board.__ef_migrations_history TO board_runtime;");
        }
    }
}

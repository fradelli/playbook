using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Board.Infrastructure.Persistence.Migrations
{
    /// <summary>Creates the history of the items. The running API adds to it, and never edits or deletes it.</summary>
    public partial class AddItemEvents : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "item_event",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    work_item_id = table.Column<Guid>(type: "uuid", nullable: false),
                    actor_id = table.Column<Guid>(type: "uuid", nullable: false),
                    kind = table.Column<string>(type: "text", nullable: false),
                    changes = table.Column<string>(type: "jsonb", nullable: false),
                    created_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_item_event", x => x.id);
                    table.ForeignKey(
                        name: "fk_item_event_account_actor_id",
                        column: x => x.actor_id,
                        principalSchema: "board",
                        principalTable: "account",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_item_event_work_item_work_item_id",
                        column: x => x.work_item_id,
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "ix_item_event_actor_id",
                schema: "board",
                table: "item_event",
                column: "actor_id");

            migrationBuilder.CreateIndex(
                name: "ix_item_event_work_item_id_created_at",
                schema: "board",
                table: "item_event",
                columns: new[] { "work_item_id", "created_at" });

            migrationBuilder.Sql("REVOKE UPDATE, DELETE ON board.item_event FROM board_runtime;");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "item_event",
                schema: "board");
        }
    }
}

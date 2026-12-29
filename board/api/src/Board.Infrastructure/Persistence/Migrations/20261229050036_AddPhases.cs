using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Board.Infrastructure.Persistence.Migrations
{
    /// <summary>Creates the phases of a project, and gives an epic its area and phase.</summary>
    public partial class AddPhases : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "area",
                schema: "board",
                table: "work_item",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "phase_id",
                schema: "board",
                table: "work_item",
                type: "uuid",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "phase",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    project_id = table.Column<Guid>(type: "uuid", nullable: false),
                    position = table.Column<int>(type: "integer", nullable: false),
                    name = table.Column<string>(type: "text", nullable: false),
                    milestone = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_phase", x => x.id);
                    table.UniqueConstraint("ak_phase_id_project_id", x => new { x.id, x.project_id });
                    table.ForeignKey(
                        name: "fk_phase_project_project_id",
                        column: x => x.project_id,
                        principalSchema: "board",
                        principalTable: "project",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "ix_work_item_phase_id_project_id",
                schema: "board",
                table: "work_item",
                columns: new[] { "phase_id", "project_id" });

            migrationBuilder.AddCheckConstraint(
                name: "ck_work_item_area_has_phase",
                schema: "board",
                table: "work_item",
                sql: "area IS NULL OR phase_id IS NOT NULL");

            migrationBuilder.AddCheckConstraint(
                name: "ck_work_item_only_epic_has_phase",
                schema: "board",
                table: "work_item",
                sql: "type = 'epic' OR phase_id IS NULL");

            migrationBuilder.CreateIndex(
                name: "ix_phase_project_id_position",
                schema: "board",
                table: "phase",
                columns: new[] { "project_id", "position" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "fk_work_item_phase_phase_id_project_id",
                schema: "board",
                table: "work_item",
                columns: new[] { "phase_id", "project_id" },
                principalSchema: "board",
                principalTable: "phase",
                principalColumns: new[] { "id", "project_id" },
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_work_item_phase_phase_id_project_id",
                schema: "board",
                table: "work_item");

            migrationBuilder.DropTable(
                name: "phase",
                schema: "board");

            migrationBuilder.DropIndex(
                name: "ix_work_item_phase_id_project_id",
                schema: "board",
                table: "work_item");

            migrationBuilder.DropCheckConstraint(
                name: "ck_work_item_area_has_phase",
                schema: "board",
                table: "work_item");

            migrationBuilder.DropCheckConstraint(
                name: "ck_work_item_only_epic_has_phase",
                schema: "board",
                table: "work_item");

            migrationBuilder.DropColumn(
                name: "area",
                schema: "board",
                table: "work_item");

            migrationBuilder.DropColumn(
                name: "phase_id",
                schema: "board",
                table: "work_item");
        }
    }
}

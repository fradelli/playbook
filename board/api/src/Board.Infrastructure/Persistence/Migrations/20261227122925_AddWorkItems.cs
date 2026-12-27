using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Board.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddWorkItems : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "project",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    slug = table.Column<string>(type: "text", nullable: false),
                    prefix = table.Column<string>(type: "text", nullable: false),
                    name = table.Column<string>(type: "text", nullable: false),
                    next_number = table.Column<int>(type: "integer", nullable: false),
                    archived_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_project", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "repository",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    project_id = table.Column<Guid>(type: "uuid", nullable: false),
                    full_name = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_repository", x => x.id);
                    table.ForeignKey(
                        name: "fk_repository_project_project_id",
                        column: x => x.project_id,
                        principalSchema: "board",
                        principalTable: "project",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "work_item",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    key = table.Column<string>(type: "text", nullable: false),
                    project_id = table.Column<Guid>(type: "uuid", nullable: false),
                    type = table.Column<string>(type: "text", nullable: false),
                    parent_id = table.Column<Guid>(type: "uuid", nullable: true),
                    repository_id = table.Column<Guid>(type: "uuid", nullable: true),
                    title = table.Column<string>(type: "text", nullable: false),
                    status = table.Column<string>(type: "text", nullable: true),
                    priority = table.Column<string>(type: "text", nullable: true),
                    position = table.Column<int>(type: "integer", nullable: false),
                    assignee_id = table.Column<Guid>(type: "uuid", nullable: true),
                    objective = table.Column<string>(type: "text", nullable: true),
                    description = table.Column<string>(type: "text", nullable: true),
                    result = table.Column<string>(type: "text", nullable: true),
                    branch = table.Column<string>(type: "text", nullable: true),
                    next_action = table.Column<string>(type: "text", nullable: true),
                    version = table.Column<int>(type: "integer", nullable: false),
                    created_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    updated_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    started_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    finished_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    archived_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_work_item", x => x.id);
                    table.UniqueConstraint("ak_work_item_id_project_id", x => new { x.id, x.project_id });
                    table.CheckConstraint("ck_work_item_epic_has_no_parent", "(type = 'epic') = (parent_id IS NULL)");
                    table.CheckConstraint("ck_work_item_epic_has_no_status", "(type = 'epic') = (status IS NULL)");
                    table.ForeignKey(
                        name: "fk_work_item_account_assignee_id",
                        column: x => x.assignee_id,
                        principalSchema: "board",
                        principalTable: "account",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_work_item_project_project_id",
                        column: x => x.project_id,
                        principalSchema: "board",
                        principalTable: "project",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_work_item_repository_repository_id",
                        column: x => x.repository_id,
                        principalSchema: "board",
                        principalTable: "repository",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_work_item_work_item_parent_id_project_id",
                        columns: x => new { x.parent_id, x.project_id },
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumns: new[] { "id", "project_id" },
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "checklist_item",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    work_item_id = table.Column<Guid>(type: "uuid", nullable: false),
                    kind = table.Column<string>(type: "text", nullable: false),
                    position = table.Column<int>(type: "integer", nullable: false),
                    text = table.Column<string>(type: "text", nullable: false),
                    is_checked = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_checklist_item", x => x.id);
                    table.ForeignKey(
                        name: "fk_checklist_item_work_item_work_item_id",
                        column: x => x.work_item_id,
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "condition",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    work_item_id = table.Column<Guid>(type: "uuid", nullable: false),
                    source_key = table.Column<string>(type: "text", nullable: true),
                    kind = table.Column<string>(type: "text", nullable: false),
                    stage = table.Column<string>(type: "text", nullable: false),
                    state = table.Column<string>(type: "text", nullable: false),
                    reason = table.Column<string>(type: "text", nullable: false),
                    action = table.Column<string>(type: "text", nullable: false),
                    responsible = table.Column<string>(type: "text", nullable: true),
                    evidence = table.Column<List<string>>(type: "text[]", nullable: false),
                    recorded_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    resolved_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_condition", x => x.id);
                    table.ForeignKey(
                        name: "fk_condition_work_item_work_item_id",
                        column: x => x.work_item_id,
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "item_link",
                schema: "board",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    from_id = table.Column<Guid>(type: "uuid", nullable: false),
                    to_id = table.Column<Guid>(type: "uuid", nullable: false),
                    kind = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_item_link", x => x.id);
                    table.CheckConstraint("ck_item_link_not_to_itself", "from_id <> to_id");
                    table.ForeignKey(
                        name: "fk_item_link_work_item_from_id",
                        column: x => x.from_id,
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_item_link_work_item_to_id",
                        column: x => x.to_id,
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "item_source",
                schema: "board",
                columns: table => new
                {
                    work_item_id = table.Column<Guid>(type: "uuid", nullable: false),
                    path = table.Column<string>(type: "text", nullable: false),
                    commit = table.Column<string>(type: "text", nullable: false),
                    markdown = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_item_source", x => x.work_item_id);
                    table.ForeignKey(
                        name: "fk_item_source_work_item_work_item_id",
                        column: x => x.work_item_id,
                        principalSchema: "board",
                        principalTable: "work_item",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_checklist_item_work_item_id_kind_position",
                schema: "board",
                table: "checklist_item",
                columns: new[] { "work_item_id", "kind", "position" });

            migrationBuilder.CreateIndex(
                name: "ix_condition_work_item_id_source_key",
                schema: "board",
                table: "condition",
                columns: new[] { "work_item_id", "source_key" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_item_link_from_id_to_id_kind",
                schema: "board",
                table: "item_link",
                columns: new[] { "from_id", "to_id", "kind" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_item_link_to_id",
                schema: "board",
                table: "item_link",
                column: "to_id");

            migrationBuilder.CreateIndex(
                name: "ix_project_prefix",
                schema: "board",
                table: "project",
                column: "prefix",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_project_slug",
                schema: "board",
                table: "project",
                column: "slug",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_repository_project_id_full_name",
                schema: "board",
                table: "repository",
                columns: new[] { "project_id", "full_name" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_work_item_assignee_id",
                schema: "board",
                table: "work_item",
                column: "assignee_id");

            migrationBuilder.CreateIndex(
                name: "ix_work_item_key",
                schema: "board",
                table: "work_item",
                column: "key",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_work_item_parent_id_project_id",
                schema: "board",
                table: "work_item",
                columns: new[] { "parent_id", "project_id" });

            migrationBuilder.CreateIndex(
                name: "ix_work_item_project_id_status_priority_position",
                schema: "board",
                table: "work_item",
                columns: new[] { "project_id", "status", "priority", "position" });

            migrationBuilder.CreateIndex(
                name: "ix_work_item_repository_id",
                schema: "board",
                table: "work_item",
                column: "repository_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "checklist_item",
                schema: "board");

            migrationBuilder.DropTable(
                name: "condition",
                schema: "board");

            migrationBuilder.DropTable(
                name: "item_link",
                schema: "board");

            migrationBuilder.DropTable(
                name: "item_source",
                schema: "board");

            migrationBuilder.DropTable(
                name: "work_item",
                schema: "board");

            migrationBuilder.DropTable(
                name: "repository",
                schema: "board");

            migrationBuilder.DropTable(
                name: "project",
                schema: "board");
        }
    }
}

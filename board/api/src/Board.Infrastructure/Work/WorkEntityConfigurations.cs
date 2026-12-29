using System.Text.Json;
using System.Text.Json.Serialization;
using Board.Domain.Access;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Board.Infrastructure.Work;

internal sealed class ProjectConfiguration : IEntityTypeConfiguration<Project>
{
    public void Configure(EntityTypeBuilder<Project> builder)
    {
        builder.HasIndex(project => project.Slug).IsUnique();
        builder.HasIndex(project => project.Prefix).IsUnique();
        builder.Property(project => project.Id).ValueGeneratedNever();
    }
}

internal sealed class PhaseConfiguration : IEntityTypeConfiguration<Phase>
{
    public void Configure(EntityTypeBuilder<Phase> builder)
    {
        builder.HasIndex(phase => new { phase.ProjectId, phase.Position }).IsUnique();
        builder.HasOne<Project>().WithMany()
            .HasForeignKey(phase => phase.ProjectId)
            .OnDelete(DeleteBehavior.Restrict);
        builder.Property(phase => phase.Id).ValueGeneratedNever();
    }
}

internal sealed class RepositoryConfiguration : IEntityTypeConfiguration<Repository>
{
    public void Configure(EntityTypeBuilder<Repository> builder)
    {
        // Two projects can deliver in the same repository.
        builder.HasIndex(repository => new { repository.ProjectId, repository.FullName }).IsUnique();
        builder.HasOne<Project>().WithMany()
            .HasForeignKey(repository => repository.ProjectId)
            .OnDelete(DeleteBehavior.Restrict);
        builder.Property(repository => repository.Id).ValueGeneratedNever();
    }
}

internal sealed class WorkItemConfiguration : IEntityTypeConfiguration<WorkItem>
{
    public void Configure(EntityTypeBuilder<WorkItem> builder)
    {
        builder.ToTable(table =>
        {
            table.HasCheckConstraint("ck_work_item_epic_has_no_parent", "(type = 'epic') = (parent_id IS NULL)");
            table.HasCheckConstraint("ck_work_item_epic_has_no_status", "(type = 'epic') = (status IS NULL)");
            table.HasCheckConstraint("ck_work_item_only_epic_has_phase", "type = 'epic' OR phase_id IS NULL");
            table.HasCheckConstraint("ck_work_item_area_has_phase", "area IS NULL OR phase_id IS NOT NULL");
        });
        builder.HasIndex(item => item.Key).IsUnique();
        builder.HasIndex(item => new { item.ProjectId, item.Status, item.Priority, item.Position });
        builder.HasOne<Project>().WithMany()
            .HasForeignKey(item => item.ProjectId)
            .OnDelete(DeleteBehavior.Restrict);

        // With the project in the key, a parent and its child, or a phase and its epic, always belong to the same one.
        builder.HasOne<WorkItem>().WithMany()
            .HasForeignKey(item => new { item.ParentId, item.ProjectId })
            .HasPrincipalKey(item => new { item.Id, item.ProjectId })
            .OnDelete(DeleteBehavior.Restrict);
        builder.HasOne<Phase>().WithMany()
            .HasForeignKey(item => new { item.PhaseId, item.ProjectId })
            .HasPrincipalKey(phase => new { phase.Id, phase.ProjectId })
            .OnDelete(DeleteBehavior.Restrict);
        builder.HasOne<Repository>().WithMany()
            .HasForeignKey(item => item.RepositoryId)
            .OnDelete(DeleteBehavior.Restrict);
        builder.HasOne<Account>().WithMany()
            .HasForeignKey(item => item.AssigneeId)
            .OnDelete(DeleteBehavior.Restrict);
        builder.Property(item => item.Id).ValueGeneratedNever();
        builder.Property(item => item.Priority).HasConversion<SnakeCaseEnumConverter<WorkItemPriority>>();
        builder.Property(item => item.Status).HasConversion<SnakeCaseEnumConverter<WorkItemStatus>>();
        builder.Property(item => item.Type).HasConversion<SnakeCaseEnumConverter<WorkItemType>>();
        builder.Property(item => item.Version).IsConcurrencyToken();
    }
}

internal sealed class ChecklistItemConfiguration : IEntityTypeConfiguration<ChecklistItem>
{
    public void Configure(EntityTypeBuilder<ChecklistItem> builder)
    {
        builder.HasIndex(entry => new { entry.WorkItemId, entry.Kind, entry.Position });
        builder.HasOne<WorkItem>().WithMany().HasForeignKey(entry => entry.WorkItemId);
        builder.Property(entry => entry.Id).ValueGeneratedNever();
        builder.Property(entry => entry.Kind).HasConversion<SnakeCaseEnumConverter<ChecklistKind>>();
    }
}

internal sealed class ItemLinkConfiguration : IEntityTypeConfiguration<ItemLink>
{
    public void Configure(EntityTypeBuilder<ItemLink> builder)
    {
        builder.ToTable(table => table.HasCheckConstraint("ck_item_link_not_to_itself", "from_id <> to_id"));
        builder.HasIndex(link => new { link.FromId, link.ToId, link.Kind }).IsUnique();
        builder.HasOne<WorkItem>().WithMany().HasForeignKey(link => link.FromId);
        builder.HasOne<WorkItem>().WithMany().HasForeignKey(link => link.ToId);
        builder.Property(link => link.Id).ValueGeneratedNever();
        builder.Property(link => link.Kind).HasConversion<SnakeCaseEnumConverter<LinkKind>>();
    }
}

internal sealed class ConditionConfiguration : IEntityTypeConfiguration<Condition>
{
    public void Configure(EntityTypeBuilder<Condition> builder)
    {
        builder.HasIndex(condition => new { condition.WorkItemId, condition.SourceKey }).IsUnique();
        builder.HasOne<WorkItem>().WithMany().HasForeignKey(condition => condition.WorkItemId);
        builder.Property(condition => condition.Id).ValueGeneratedNever();
        builder.Property(condition => condition.Kind).HasConversion<SnakeCaseEnumConverter<ConditionKind>>();
        builder.Property(condition => condition.Stage).HasConversion<SnakeCaseEnumConverter<ConditionStage>>();
        builder.Property(condition => condition.State).HasConversion<SnakeCaseEnumConverter<ConditionState>>();
    }
}

internal sealed class ItemSourceConfiguration : IEntityTypeConfiguration<ItemSource>
{
    public void Configure(EntityTypeBuilder<ItemSource> builder)
    {
        builder.HasKey(source => source.WorkItemId);
        builder.HasOne<WorkItem>().WithOne().HasForeignKey<ItemSource>(source => source.WorkItemId);
        builder.Property(source => source.WorkItemId).ValueGeneratedNever();
    }
}

internal sealed class ItemEventConfiguration : IEntityTypeConfiguration<ItemEvent>
{
    private static readonly JsonSerializerOptions _json = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.SnakeCaseLower, allowIntegerValues: false) },
    };

    public void Configure(EntityTypeBuilder<ItemEvent> builder)
    {
        builder.HasIndex(entry => new { entry.WorkItemId, entry.CreatedAt });
        builder.HasOne<WorkItem>().WithMany()
            .HasForeignKey(entry => entry.WorkItemId)
            .OnDelete(DeleteBehavior.Restrict);
        builder.HasOne<Account>().WithMany()
            .HasForeignKey(entry => entry.ActorId)
            .OnDelete(DeleteBehavior.Restrict);
        builder.Property(entry => entry.Id).ValueGeneratedNever();
        builder.Property(entry => entry.Kind).HasConversion<SnakeCaseEnumConverter<ItemEventKind>>();

        // An event never changes, so a comparison by reference is enough.
        builder.Property(entry => entry.Changes)
            .HasColumnType("jsonb")
            .HasConversion(
                changes => JsonSerializer.Serialize(changes, _json),
                text => JsonSerializer.Deserialize<List<FieldChange>>(text, _json)!,
                new ValueComparer<IReadOnlyList<FieldChange>>(
                    (left, right) => ReferenceEquals(left, right),
                    changes => changes.Count,
                    changes => changes));
    }
}

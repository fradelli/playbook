using Board.Application.Roadmap;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Roadmap;

internal sealed class RoadmapImporter(BoardDbContext context, TimeProvider clock) : IRoadmapImporter
{
    public async Task<ImportOutcome> ImportAsync(
        RoadmapFile file,
        bool isTrial,
        CancellationToken cancellationToken)
    {
        context.ChangeTracker.Clear();
        await using var transaction = await context.Database.BeginTransactionAsync(cancellationToken);

        // Two imports, or an import and a user, never write at the same time. Reads continue.
        await context.Database.ExecuteSqlAsync(
            $"LOCK TABLE board.project, board.work_item IN SHARE ROW EXCLUSIVE MODE",
            cancellationToken);

        var writer = await RoadmapWriter.LoadAsync(context, clock.GetUtcNow(), cancellationToken);
        writer.Write(file);
        context.ChangeTracker.DetectChanges();
        var createdRows = context.ChangeTracker.Entries().Count(entry => entry.State == EntityState.Added);
        await context.SaveChangesAsync(cancellationToken);

        // The comparison must see what PostgreSQL has, not the objects that were just written.
        context.ChangeTracker.Clear();
        var (counts, differences) = await RoadmapComparison.CompareAsync(context, file, cancellationToken);
        var isSaved = !isTrial && differences.Count == 0;

        if (isSaved)
        {
            await transaction.CommitAsync(cancellationToken);
        }
        else
        {
            await transaction.RollbackAsync(cancellationToken);
        }

        return new ImportOutcome(
            isSaved,
            createdRows,
            writer.Created,
            writer.Changed,
            writer.Archived,
            counts,
            differences);
    }
}

using Board.Domain.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Board.Infrastructure.Access;

internal sealed class AccountConfiguration : IEntityTypeConfiguration<Account>
{
    public void Configure(EntityTypeBuilder<Account> builder)
    {
        builder.HasIndex(account => account.Username).IsUnique();
        builder.Property(account => account.Id).ValueGeneratedNever();
        builder.Property(account => account.Role).HasConversion<SnakeCaseEnumConverter<AccountRole>>();
    }
}

internal sealed class AccountLinkConfiguration : IEntityTypeConfiguration<AccountLink>
{
    public void Configure(EntityTypeBuilder<AccountLink> builder)
    {
        builder.HasIndex(link => link.TokenHash).IsUnique();
        builder.HasIndex(link => link.ExpiresAt);

        // One link of each purpose works at a time.
        builder.HasIndex(link => new { link.AccountId, link.Purpose }).IsUnique().HasFilter("used_at IS NULL");
        builder.HasOne<Account>().WithMany().HasForeignKey(link => link.AccountId);
        builder.Property(link => link.Id).ValueGeneratedNever();
        builder.Property(link => link.Purpose).HasConversion<SnakeCaseEnumConverter<LinkPurpose>>();
    }
}

internal sealed class SessionConfiguration : IEntityTypeConfiguration<Session>
{
    public void Configure(EntityTypeBuilder<Session> builder)
    {
        builder.HasIndex(session => session.TokenHash).IsUnique();
        builder.HasIndex(session => session.ExpiresAt);
        builder.HasOne<Account>().WithMany().HasForeignKey(session => session.AccountId);
        builder.Property(session => session.Id).ValueGeneratedNever();
    }
}

internal sealed class RateLimitCounterConfiguration : IEntityTypeConfiguration<RateLimitCounter>
{
    public void Configure(EntityTypeBuilder<RateLimitCounter> builder)
    {
        builder.ToTable("rate_limit");
        builder.HasKey(counter => counter.KeyHash);
        builder.HasIndex(counter => counter.WindowStart);
    }
}

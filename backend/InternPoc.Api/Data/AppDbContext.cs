using InternPoc.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace InternPoc.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(product => product.Id);
            entity.Property(product => product.Name).IsRequired().HasMaxLength(100);
            entity.Property(product => product.Price).HasColumnType("numeric(18,2)");
            entity.Property(product => product.CreatedAt).IsRequired();
        });
    }
}

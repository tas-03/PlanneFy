using Microsoft.EntityFrameworkCore;
using PlanneFy.Backend.Models;
namespace PlanneFy.Backend;

public class PlanneFyDbContext : DbContext
{
    public PlanneFyDbContext(DbContextOptions<PlanneFyDbContext> options) : base(options) { }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TaskItem>(a =>
        {
            a.ToTable("Tasks");
            a.HasKey(a => a.Id);
        });

    }

    public DbSet<TaskItem> Tasks { get; set; } = null!;
}

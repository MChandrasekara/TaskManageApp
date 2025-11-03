using Microsoft.EntityFrameworkCore;
using TaskManageApp.Api.Models;

namespace TaskManageApp.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> opts) : base(opts) { }

        public DbSet<TaskItem> Tasks { get; set; } = null!;
        public DbSet<User> Users { get; set; } = null!;
    }
}

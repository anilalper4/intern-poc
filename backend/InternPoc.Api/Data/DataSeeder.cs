using InternPoc.Api.Models;

namespace InternPoc.Api.Data;

public static class DataSeeder
{
    public static void Seed(AppDbContext context)
    {
        if (context.Products.Any())
        {
            return;
        }

        context.Products.AddRange(
            new Product { Name = "Keyboard", Price = 1200 },
            new Product { Name = "Mouse", Price = 650 },
            new Product { Name = "Monitor", Price = 5400 }
        );

        context.SaveChanges();
    }
}

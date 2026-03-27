using Microsoft.EntityFrameworkCore;

namespace PlanneFy.Backend.Services;

public static class ServicesExtensions
{
    public static void AddDatabase(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<PlanneFyDbContext>(options =>
                options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));
    }

    public static void AddCorsPolicy(this IServiceCollection services)
    {

        services.AddCors(options =>
        {
            options.AddPolicy("AllowReactApp", policy =>
            {
                policy.WithOrigins("http://localhost:3000", "http://localhost:3001")
                .AllowAnyMethod()
                .AllowAnyHeader();
            });
        });
    }
}

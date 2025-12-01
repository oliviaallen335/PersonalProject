var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();


builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(
        policy =>
        {
            policy.AllowAnyOrigin() 
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();


app.UseDefaultFiles();


app.UseStaticFiles();


app.UseRouting();


app.UseCors();

app.UseAuthorization();


app.MapControllers();


app.Run("http://localhost:5000");
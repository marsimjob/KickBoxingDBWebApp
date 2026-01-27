using KickBoxingClub.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// 1. Add Database Context
// This reads the "DefaultConnection" string we added to appsettings.json
builder.Services.AddDbContext<KickBoxingClubDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Add CORS (Allows your React app to talk to this API later)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000", "http://localhost:5173") // React ports
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// 3. Add Controllers (and fix the "Circular Reference" JSON error)
builder.Services.AddControllers().AddJsonOptions(x =>
   x.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// 4. Use CORS
app.UseCors("AllowReactApp");

app.UseAuthorization();

// 5. Map Controllers
app.MapControllers();

app.Run();
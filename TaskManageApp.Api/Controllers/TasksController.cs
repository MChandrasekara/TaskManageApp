using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManageApp.Api.Data;
using TaskManageApp.Api.Models;

namespace TaskManageApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly AppDbContext _db;
    public TasksController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? q, [FromQuery] string? sortBy, [FromQuery] bool asc = true)
    {
        var query = _db.Tasks.AsQueryable();

        if (!string.IsNullOrWhiteSpace(q))
            query = query.Where(t => t.Title.Contains(q) || (t.Description ?? string.Empty).Contains(q));

        if (!string.IsNullOrEmpty(sortBy))
        {
            query = sortBy.ToLower() switch
            {
                "title" => asc ? query.OrderBy(t => t.Title) : query.OrderByDescending(t => t.Title),
                "createdat" => asc ? query.OrderBy(t => t.CreatedAt) : query.OrderByDescending(t => t.CreatedAt),
                "duedate" => asc ? query.OrderBy(t => t.DueDate) : query.OrderByDescending(t => t.DueDate),
                _ => query
            };
        }

        var items = await query.ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id}", Name = "GetTask")]
    public async Task<IActionResult> Get(int id)
    {
        var item = await _db.Tasks.FindAsync(id);
        if (item == null) return NotFound();
        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TaskItem model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        _db.Tasks.Add(model);
        await _db.SaveChangesAsync();
        return CreatedAtRoute("GetTask", new { id = model.Id }, model);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] TaskItem model)
    {
        if (id != model.Id) return BadRequest("Id mismatch");
        if (!ModelState.IsValid) return BadRequest(ModelState);
        var existing = await _db.Tasks.FindAsync(id);
        if (existing == null) return NotFound();

        existing.Title = model.Title;
        existing.Description = model.Description;
        existing.IsCompleted = model.IsCompleted;
        existing.DueDate = model.DueDate;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Tasks.FindAsync(id);
        if (item == null) return NotFound();
        _db.Tasks.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}

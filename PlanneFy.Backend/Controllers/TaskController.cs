using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PlanneFy.Backend.Models;

namespace PlanneFy.Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TaskController : ControllerBase
{
    private readonly PlanneFyDbContext _dbContext;
    public TaskController(PlanneFyDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var tasks = await _dbContext.Tasks.ToListAsync();
        return Ok(tasks);
    }

    [HttpPost]
    public async Task<IActionResult> CreateTask([FromBody] TaskItem newTask)
    {
        newTask.Id = Guid.NewGuid();
        _dbContext.Tasks.Add(newTask);
        await _dbContext.SaveChangesAsync();
        return Ok(newTask);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(Guid id, [FromBody] TaskItem updateTask)
    {
        var existingTasks = await _dbContext.Tasks.FirstOrDefaultAsync(x => x.Id == id);
        if (existingTasks == null)
        {
            return NotFound();
        }
        existingTasks.Text = updateTask.Text;
        existingTasks.IsComplited = updateTask.IsComplited;
        await _dbContext.SaveChangesAsync();
        return Ok(existingTasks);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(Guid id)
    {
        var task = await _dbContext.Tasks.FirstOrDefaultAsync(x => x.Id == id);
        if (task == null)
        {
            return NotFound();
        }
        _dbContext.Tasks.Remove(task);
        await _dbContext.SaveChangesAsync();
        return Ok();
    }

    [HttpGet("week")]
    public async Task<IActionResult> GetTaskByWeek([FromQuery] string start, [FromQuery] string end)
    {
        var startDate = DateOnly.Parse(start);
        var endDate = DateOnly.Parse(end);

        var tasks = await _dbContext.Tasks.Where(t=> t.Date >= startDate && t.Date <= endDate).OrderBy(t => t.Date).ToListAsync();

        return Ok(tasks);
    }
}

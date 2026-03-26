using Microsoft.AspNetCore.Mvc;
using PlanneFy.Backend.Models;

namespace PlanneFy.Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TaskController : ControllerBase
{
    private static List<TaskItem> _task = new();
    private static int _nextId = 1;

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(_task);
    }

    [HttpPost]
    public IActionResult CreateTask([FromBody] TaskItem newTask)
    {
       newTask.Id = _nextId++;
        _task.Add(newTask);
        return Ok(newTask);
    }

    [HttpPut("{id}")]
    public IActionResult UpdateTask(int id, [FromBody] TaskItem updateTask)
    {
        var existingTasks = _task.FirstOrDefault(x => x.Id == id);
        if (existingTasks == null) {
            return NotFound();
        }
        existingTasks.Text = updateTask.Text;
        existingTasks.IsComplited = updateTask.IsComplited;
        return Ok(existingTasks);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteTask(int id) {
        var task = _task.FirstOrDefault(x => x.Id == id);
        if (task == null)
        {
            return NotFound();
        }
        _task.Remove(task);
        return Ok();
    }


}

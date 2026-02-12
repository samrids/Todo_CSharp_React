using Microsoft.AspNetCore.Mvc;
using ToDo.BackEnd.Models;
using ToDo.BackEnd.Repositories;

namespace ToDo.BackEnd.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TodoController : ControllerBase
    {
        private readonly ITodoRepository _todoRepository;

        public TodoController(ITodoRepository todoRepository)
        {
            _todoRepository = todoRepository;
        }

        /// <summary>
        /// Get all todo items
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TodoItem>>> GetAll()
        {
            var todos = await _todoRepository.GetAllAsync();
            return Ok(todos);
        }

        /// <summary>
        /// Get a specific todo item by ID
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<TodoItem>> GetById(int id)
        {
            var todo = await _todoRepository.GetByIdAsync(id);
            
            if (todo == null)
            {
                return NotFound(new { message = $"Todo item with ID {id} not found." });
            }
            
            return Ok(todo);
        }

        /// <summary>
        /// Get only completed todo items
        /// </summary>
        [HttpGet("completed")]
        public async Task<ActionResult<IEnumerable<TodoItem>>> GetCompleted()
        {
            var todos = await _todoRepository.GetCompletedAsync();
            return Ok(todos);
        }

        /// <summary>
        /// Get only pending (not completed) todo items
        /// </summary>
        [HttpGet("pending")]
        public async Task<ActionResult<IEnumerable<TodoItem>>> GetPending()
        {
            var todos = await _todoRepository.GetPendingAsync();
            return Ok(todos);
        }

        /// <summary>
        /// Create a new todo item
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<TodoItem>> Create([FromBody] TodoItem todoItem)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var createdTodo = await _todoRepository.CreateAsync(todoItem);
            
            return CreatedAtAction(
                nameof(GetById), 
                new { id = createdTodo.Id }, 
                createdTodo
            );
        }

        /// <summary>
        /// Update an existing todo item
        /// </summary>
        [HttpPut("{id}")]
        public async Task<ActionResult<TodoItem>> Update(int id, [FromBody] TodoItem todoItem)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var updatedTodo = await _todoRepository.UpdateAsync(id, todoItem);
            
            if (updatedTodo == null)
            {
                return NotFound(new { message = $"Todo item with ID {id} not found." });
            }
            
            return Ok(updatedTodo);
        }

        /// <summary>
        /// Delete a todo item
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var result = await _todoRepository.DeleteAsync(id);
            
            if (!result)
            {
                return NotFound(new { message = $"Todo item with ID {id} not found." });
            }
            
            return Ok(new { message = $"Todo item with ID {id} deleted successfully." });
        }

        /// <summary>
        /// Toggle the completion status of a todo item
        /// </summary>
        [HttpPatch("{id}/toggle")]
        public async Task<ActionResult<TodoItem>> ToggleComplete(int id)
        {
            var todo = await _todoRepository.GetByIdAsync(id);
            
            if (todo == null)
            {
                return NotFound(new { message = $"Todo item with ID {id} not found." });
            }

            todo.IsCompleted = !todo.IsCompleted;
            var updatedTodo = await _todoRepository.UpdateAsync(id, todo);
            
            return Ok(updatedTodo);
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using ToDo.BackEnd.Models;
using ToDo.BackEnd.Repositories;

namespace ToDo.BackEnd.Controllers
{
    /// <summary>
    /// API endpoints for managing todo items
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TodoController : ControllerBase
    {
        private readonly ITodoRepository _todoRepository;

        /// <summary>
        /// Initializes a new instance of the TodoController
        /// </summary>
        /// <param name="todoRepository">The todo repository dependency</param>
        public TodoController(ITodoRepository todoRepository)
        {
            _todoRepository = todoRepository;
        }

        /// <summary>
        /// Get all todo items
        /// </summary>
        /// <remarks>
        /// Returns a list of all todo items in the system, regardless of completion status.
        /// </remarks>
        /// <returns>List of all todo items</returns>
        /// <response code="200">Successfully retrieved all todo items</response>
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<TodoItem>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<TodoItem>>> GetAll()
        {
            var todos = await _todoRepository.GetAllAsync();
            return Ok(todos);
        }

        /// <summary>
        /// Get a specific todo item by ID
        /// </summary>
        /// <remarks>
        /// Retrieves a single todo item by its unique identifier.
        /// </remarks>
        /// <param name="id">The ID of the todo item to retrieve</param>
        /// <returns>The requested todo item</returns>
        /// <response code="200">Successfully retrieved the todo item</response>
        /// <response code="404">Todo item with the specified ID was not found</response>
        [HttpGet("{id}")]
        [ProducesResponseType(typeof(TodoItem), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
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
        /// <remarks>
        /// Returns a list of all todo items that have been marked as completed.
        /// </remarks>
        /// <returns>List of completed todo items</returns>
        /// <response code="200">Successfully retrieved completed todo items</response>
        [HttpGet("completed")]
        [ProducesResponseType(typeof(IEnumerable<TodoItem>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<TodoItem>>> GetCompleted()
        {
            var todos = await _todoRepository.GetCompletedAsync();
            return Ok(todos);
        }

        /// <summary>
        /// Get only pending (not completed) todo items
        /// </summary>
        /// <remarks>
        /// Returns a list of all todo items that are not yet completed.
        /// </remarks>
        /// <returns>List of pending todo items</returns>
        /// <response code="200">Successfully retrieved pending todo items</response>
        [HttpGet("pending")]
        [ProducesResponseType(typeof(IEnumerable<TodoItem>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<TodoItem>>> GetPending()
        {
            var todos = await _todoRepository.GetPendingAsync();
            return Ok(todos);
        }

        /// <summary>
        /// Create a new todo item
        /// </summary>
        /// <remarks>
        /// Creates a new todo item with the provided details. The item will be assigned a unique ID and have timestamps set automatically.
        /// </remarks>
        /// <param name="todoItem">The todo item object containing title, description, and priority</param>
        /// <returns>The created todo item with its assigned ID</returns>
        /// <response code="201">Successfully created the todo item</response>
        /// <response code="400">Invalid input or model validation failed</response>
        [HttpPost]
        [ProducesResponseType(typeof(TodoItem), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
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
        /// <remarks>
        /// Updates an existing todo item with new values. The UpdatedAt timestamp will be automatically updated.
        /// </remarks>
        /// <param name="id">The ID of the todo item to update</param>
        /// <param name="todoItem">The updated todo item data</param>
        /// <returns>The updated todo item</returns>
        /// <response code="200">Successfully updated the todo item</response>
        /// <response code="400">Invalid input or model validation failed</response>
        /// <response code="404">Todo item with the specified ID was not found</response>
        [HttpPut("{id}")]
        [ProducesResponseType(typeof(TodoItem), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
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
        /// <remarks>
        /// Permanently removes a todo item from the system. This action cannot be undone.
        /// </remarks>
        /// <param name="id">The ID of the todo item to delete</param>
        /// <returns>Success message</returns>
        /// <response code="200">Successfully deleted the todo item</response>
        /// <response code="404">Todo item with the specified ID was not found</response>
        [HttpDelete("{id}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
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
        /// <remarks>
        /// Toggles the completion status of a todo item. If not completed, it will be marked as completed, and vice versa.
        /// The CompletedAt timestamp will be updated accordingly.
        /// </remarks>
        /// <param name="id">The ID of the todo item to toggle</param>
        /// <returns>The updated todo item with the new completion status</returns>
        /// <response code="200">Successfully toggled the todo item completion status</response>
        /// <response code="404">Todo item with the specified ID was not found</response>
        [HttpPatch("{id}/toggle")]
        [ProducesResponseType(typeof(TodoItem), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<TodoItem>> ToggleComplete(int id)
        {
            var todo = await _todoRepository.GetByIdAsync(id);
            
            if (todo == null)
            {
                return NotFound(new { message = $"Todo item with ID {id} not found." });
            }

            todo.IsCompleted = !todo.IsCompleted;
            todo.CompletedAt = todo.IsCompleted ? DateTime.UtcNow : null;
            todo.UpdatedAt = DateTime.UtcNow;
            var updatedTodo = await _todoRepository.UpdateAsync(id, todo);
            
            return Ok(updatedTodo);
        }
    }
}

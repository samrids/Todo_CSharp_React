using System.Collections.Generic;
using System.Threading.Tasks;
using ToDo.BackEnd.Models;

namespace ToDo.BackEnd.Repositories
{
    public interface ITodoRepository
    {
        Task<IEnumerable<TodoItem>> GetAllAsync();
        Task<TodoItem?> GetByIdAsync(int id);
        Task<TodoItem> CreateAsync(TodoItem todoItem);
        Task<TodoItem?> UpdateAsync(int id, TodoItem todoItem);
        Task<bool> DeleteAsync(int id);
        Task<IEnumerable<TodoItem>> GetCompletedAsync();
        Task<IEnumerable<TodoItem>> GetPendingAsync();
    }
}

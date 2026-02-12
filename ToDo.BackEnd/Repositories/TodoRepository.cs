using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using ToDo.BackEnd.Data;
using ToDo.BackEnd.Models;

namespace ToDo.BackEnd.Repositories
{
    public class TodoRepository : ITodoRepository
    {
        private readonly DataContext _context;

        public TodoRepository(DataContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<TodoItem>> GetAllAsync()
        {
            return await _context.TodoItems
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();
        }

        public async Task<TodoItem?> GetByIdAsync(int id)
        {
            return await _context.TodoItems.FindAsync(id);
        }

        public async Task<TodoItem> CreateAsync(TodoItem todoItem)
        {
            todoItem.Id = 0; // Ensure auto-generation
            todoItem.IsCompleted = false;
            todoItem.CompletedAt = null;
            todoItem.CreatedAt = DateTime.UtcNow;
            todoItem.UpdatedAt = DateTime.UtcNow;
            
            _context.TodoItems.Add(todoItem);
            await _context.SaveChangesAsync();
            
            return todoItem;
        }

        public async Task<TodoItem?> UpdateAsync(int id, TodoItem todoItem)
        {
            var existingTodo = await _context.TodoItems.FindAsync(id);
            
            if (existingTodo == null)
            {
                return null;
            }

            existingTodo.Title = todoItem.Title;
            existingTodo.Description = todoItem.Description;
            existingTodo.Priority = todoItem.Priority;
            existingTodo.DueDate = todoItem.DueDate;
            existingTodo.UpdatedAt = DateTime.UtcNow;

            // Update CompletedAt when completion status changes
            if (todoItem.IsCompleted != existingTodo.IsCompleted)
            {
                existingTodo.IsCompleted = todoItem.IsCompleted;
                existingTodo.CompletedAt = todoItem.IsCompleted ? DateTime.UtcNow : null;
            }
            else if (todoItem.IsCompleted && todoItem.CompletedAt != null)
            {
                // Preserve CompletedAt if explicitly provided (e.g. from ToggleComplete)
                existingTodo.CompletedAt = todoItem.CompletedAt;
            }

            await _context.SaveChangesAsync();
            
            return existingTodo;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var todoItem = await _context.TodoItems.FindAsync(id);
            
            if (todoItem == null)
            {
                return false;
            }

            _context.TodoItems.Remove(todoItem);
            await _context.SaveChangesAsync();
            
            return true;
        }

        public async Task<IEnumerable<TodoItem>> GetCompletedAsync()
        {
            return await _context.TodoItems
                .Where(t => t.IsCompleted)
                .OrderByDescending(t => t.CompletedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<TodoItem>> GetPendingAsync()
        {
            return await _context.TodoItems
                .Where(t => !t.IsCompleted)
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();
        }
    }
}

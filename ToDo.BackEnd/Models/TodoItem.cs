using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ToDo.BackEnd.Models
{
    /// <summary>
    /// Represents a single todo item in the system
    /// </summary>
    public class TodoItem
    {
        /// <summary>
        /// Unique identifier for the todo item
        /// </summary>
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        /// <summary>
        /// The title of the todo item (required, max 200 characters)
        /// </summary>
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        /// <summary>
        /// Optional detailed description of the todo item (max 1000 characters)
        /// </summary>
        [MaxLength(1000)]
        public string? Description { get; set; }

        /// <summary>
        /// Whether the todo item is completed or not
        /// </summary>
        public bool IsCompleted { get; set; } = false;

        /// <summary>
        /// The date and time when the todo item was created
        /// </summary>
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// The date and time when the todo item was marked as completed (null if not completed)
        /// </summary>
        public DateTime? CompletedAt { get; set; }

        /// <summary>
        /// The date and time when the todo item was last updated
        /// </summary>
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// Priority level of the todo item (Low, Medium, High)
        /// </summary>
        [MaxLength(50)]
        public string Priority { get; set; } = "Medium"; // Low, Medium, High

        /// <summary>
        /// Optional due date for the todo item
        /// </summary>
        public DateTime? DueDate { get; set; }
    }
}

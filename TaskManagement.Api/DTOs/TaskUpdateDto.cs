using System.ComponentModel.DataAnnotations;

namespace TaskManagement.Api.DTOs
{
    public class TaskUpdateDto
    {
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string? Description { get; set; }

        public DateTime? DueDate { get; set; }

        [Range(1, 5)]
        public int Priority { get; set; }

        public bool IsCompleted { get; set; }
    }
}

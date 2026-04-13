using TaskManagement.Api.DTOs;
using TaskManagement.Api.Models;
using TaskManagement.Api.Repositories.Interfaces;
using TaskManagement.Api.Services.Interfaces;

namespace TaskManagement.Api.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;

        public TaskService(ITaskRepository taskRepository)
        {
            _taskRepository = taskRepository;
        }

        public async Task<List<TaskResponseDto>> GetAllAsync()
        {
            var tasks = await _taskRepository.GetAllAsync();

            return tasks.Select(MapToResponseDto).ToList();
        }

        public async Task<TaskResponseDto?> GetByIdAsync(int id)
        {
            var taskItem = await _taskRepository.GetByIdAsync(id);

            if (taskItem == null)
                return null;

            return MapToResponseDto(taskItem);
        }

        public async Task<TaskResponseDto> CreateAsync(TaskCreateDto dto)
        {
            var taskItem = new TaskItem
            {
                Title = dto.Title,
                Description = dto.Description,
                DueDate = dto.DueDate,
                Priority = dto.Priority,
                IsCompleted = false,
                CreatedAt = DateTime.UtcNow
            };

            var createdTask = await _taskRepository.AddAsync(taskItem);

            return MapToResponseDto(createdTask);
        }

        public async Task<bool> UpdateAsync(int id, TaskUpdateDto dto)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);

            if (existingTask == null)
                return false;

            existingTask.Title = dto.Title;
            existingTask.Description = dto.Description;
            existingTask.DueDate = dto.DueDate;
            existingTask.Priority = dto.Priority;
            existingTask.IsCompleted = dto.IsCompleted;

            await _taskRepository.UpdateAsync(existingTask);
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);

            if (existingTask == null)
                return false;

            await _taskRepository.DeleteAsync(existingTask);
            return true;
        }

        private static TaskResponseDto MapToResponseDto(TaskItem taskItem)
        {
            return new TaskResponseDto
            {
                Id = taskItem.Id,
                Title = taskItem.Title,
                Description = taskItem.Description,
                DueDate = taskItem.DueDate,
                Priority = taskItem.Priority,
                IsCompleted = taskItem.IsCompleted,
                CreatedAt = taskItem.CreatedAt
            };
        }

        public async Task<bool> MarkCompleteAsync(int id)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);

            if (existingTask == null)
                return false;

            existingTask.IsCompleted = true;

            await _taskRepository.UpdateAsync(existingTask);
            return true;
        }
    }
}

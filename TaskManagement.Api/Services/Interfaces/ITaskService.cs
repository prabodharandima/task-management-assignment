using TaskManagement.Api.DTOs;

namespace TaskManagement.Api.Services.Interfaces
{
    public interface ITaskService
    {
        Task<List<TaskResponseDto>> GetAllAsync();
        Task<TaskResponseDto?> GetByIdAsync(int id);
        Task<TaskResponseDto> CreateAsync(TaskCreateDto dto);
        Task<bool> UpdateAsync(int id, TaskUpdateDto dto);
        Task<bool> DeleteAsync(int id);
        Task<bool> MarkCompleteAsync(int id);
    }
}

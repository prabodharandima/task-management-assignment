namespace TaskManagement.Api.Services.Interfaces
{
    public interface IAuthService
    {
        bool ValidateCredentials(string username, string password);
    }
}

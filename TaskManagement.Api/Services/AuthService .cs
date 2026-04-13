using TaskManagement.Api.Services.Interfaces;

namespace TaskManagement.Api.Services
{
    public class AuthService : IAuthService
    {
        private const string ValidUsername = "admin";
        private const string ValidPassword = "1234";

        public bool ValidateCredentials(string username, string password)
        {
            return username == ValidUsername && password == ValidPassword;
        }
    }
}

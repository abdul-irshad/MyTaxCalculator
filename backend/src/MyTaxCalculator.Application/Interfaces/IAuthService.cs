using MyTaxCalculator.Application.DTOs;

namespace MyTaxCalculator.Application.Interfaces;

public interface IAuthService
{
    Task<LoginResponse> LoginAsync(LoginRequest request, CancellationToken cancellationToken = default);
}

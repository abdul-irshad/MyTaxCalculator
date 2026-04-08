using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyTaxCalculator.Application.DTOs;
using MyTaxCalculator.Domain.Interfaces;

namespace MyTaxCalculator.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TaxController : ControllerBase
{
    private readonly IUserRepository _userRepository;

    public TaxController(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    [HttpPost("ctc")]
    public async Task<IActionResult> SaveCTC(
        [FromBody] SaveCTCRequest request,
        CancellationToken cancellationToken)
    {
        var userIdClaim = User.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;
        if (userIdClaim is null || !Guid.TryParse(userIdClaim, out var userId))
            return Unauthorized();

        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user is null)
            return NotFound(new { message = "User not found." });

        user.AnnualCTC = request.AnnualCTC;
        user.UpdatedAt = DateTime.UtcNow;
        await _userRepository.UpdateAsync(user, cancellationToken);

        return Ok(new SaveCTCResponse(user.AnnualCTC.Value, "Annual CTC saved successfully."));
    }

    [HttpGet("ctc")]
    public async Task<IActionResult> GetCTC(CancellationToken cancellationToken)
    {
        var userIdClaim = User.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;
        if (userIdClaim is null || !Guid.TryParse(userIdClaim, out var userId))
            return Unauthorized();

        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user is null)
            return NotFound(new { message = "User not found." });

        return Ok(new { annualCTC = user.AnnualCTC });
    }
}

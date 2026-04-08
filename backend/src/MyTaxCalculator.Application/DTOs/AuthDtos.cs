namespace MyTaxCalculator.Application.DTOs;

public record LoginRequest(string Email, string Password);

public record LoginResponse(string Token, string Email, string FullName);

public record SaveCTCRequest(decimal AnnualCTC);

public record SaveCTCResponse(decimal AnnualCTC, string Message);

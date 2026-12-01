package com.jobportal.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
public record CompanyRequest(
    @NotBlank(message = "Company name is required") String name,
    @NotBlank @Email(message = "Invalid email") String email,
    @NotBlank(message = "Location is required") String location,
    @NotBlank(message = "Industry is required") String industry,
    String password) {}

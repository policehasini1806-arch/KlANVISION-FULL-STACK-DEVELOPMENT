package com.jobportal.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
public record CandidateRequest(
    @NotBlank(message = "Name is required") String name,
    @NotBlank @Email(message = "Invalid email") String email,
    @Pattern(regexp = "\\d{10}", message = "Phone must be 10 digits") String phone,
    @NotBlank(message = "Skills are required") String skills,
    @NotBlank(message = "Education is required") String education,
    @NotNull(message = "Experience is required") @Min(value = 0, message = "Invalid experience") @Max(value = 60, message = "Invalid experience") Integer experience,
    @Size(min = 6, message = "Password must be at least 6 characters") String password) {}

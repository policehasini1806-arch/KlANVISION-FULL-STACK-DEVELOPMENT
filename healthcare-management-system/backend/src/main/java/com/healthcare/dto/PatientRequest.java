package com.healthcare.dto;
import jakarta.validation.constraints.*;
public record PatientRequest(
    @NotBlank(message = "Name is required") String name,
    @NotBlank @Email(message = "Invalid email") String email,
    @Pattern(regexp = "\\d{10}", message = "Phone must be 10 digits") String phone,
    @NotNull(message = "Age is required") @Min(value = 0, message = "Invalid age") @Max(value = 120, message = "Invalid age") Integer age,
    @NotBlank(message = "Gender is required") String gender,
    @Size(min = 6, message = "Password must be at least 6 characters") String password) {}

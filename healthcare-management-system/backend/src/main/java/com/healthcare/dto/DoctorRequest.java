package com.healthcare.dto;
import jakarta.validation.constraints.*;
public record DoctorRequest(
    @NotBlank(message = "Name is required") String name,
    @NotBlank(message = "Specialization is required") String specialization,
    @NotNull @Min(value = 0, message = "Experience cannot be negative") Integer experience,
    @Pattern(regexp = "\\d{10}", message = "Contact must be 10 digits") String contact,
    @NotBlank @Email(message = "Invalid email") String email,
    String password) {}

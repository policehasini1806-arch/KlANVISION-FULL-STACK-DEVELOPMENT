package com.jobportal.dto;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
public record JobRequest(
    Long companyId, // required when creating
    @NotBlank(message = "Job title is required") String title,
    @NotBlank(message = "Description is required") @Size(max = 4000, message = "Description too long") String description,
    @NotBlank(message = "Required skills are required") String requiredSkills,
    @NotNull(message = "Salary is required") @Min(value = 0, message = "Salary cannot be negative") Long salary,
    @NotBlank(message = "Location is required") String location) {}

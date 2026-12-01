package com.ecommerce.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
public record CustomerRequest(
    @NotBlank(message = "Name is required") String name,
    @NotBlank @Email(message = "Invalid email") String email,
    @Pattern(regexp = "\\d{10}", message = "Phone must be 10 digits") String phone,
    @NotBlank(message = "Delivery address is required") @Size(max = 500, message = "Address too long") String address,
    @Size(min = 6, message = "Password must be at least 6 characters") String password) {}

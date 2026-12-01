package com.ecommerce.dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
public record CustomerUpdateRequest(
    @NotBlank(message = "Name is required") String name,
    @Pattern(regexp = "\\d{10}", message = "Phone must be 10 digits") String phone,
    @NotBlank(message = "Delivery address is required") @Size(max = 500, message = "Address too long") String address) {}

package com.ecommerce.dto;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
public record ProductRequest(
    @NotBlank(message = "Product ID is required") @Pattern(regexp = "^[A-Za-z0-9-]{2,30}$", message = "Product ID: letters, digits and '-' only") String productCode,
    @NotBlank(message = "Product name is required") String name,
    @NotBlank(message = "Category is required") String category,
    @NotNull(message = "Price is required") @DecimalMin(value = "0.01", message = "Price must be greater than 0") BigDecimal price,
    @NotNull(message = "Quantity is required") @Min(value = 0, message = "Quantity cannot be negative") Integer quantity,
    @Size(max = 1000, message = "Description too long") String description) {}

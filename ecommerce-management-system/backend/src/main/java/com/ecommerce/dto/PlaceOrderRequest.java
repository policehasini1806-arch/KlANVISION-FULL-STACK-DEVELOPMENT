package com.ecommerce.dto;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
public record PlaceOrderRequest(
    @NotNull(message = "Customer is required") Long customerId,
    @Size(max = 500, message = "Address too long") String deliveryAddress) {}

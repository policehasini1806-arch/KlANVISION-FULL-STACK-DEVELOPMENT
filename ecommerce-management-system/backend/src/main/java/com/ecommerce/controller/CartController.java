package com.ecommerce.controller;

import com.ecommerce.dto.CartItemRequest;
import com.ecommerce.dto.QuantityRequest;
import com.ecommerce.entity.Cart;
import com.ecommerce.service.CartService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController @RequestMapping("/api/cart/{customerId}")
public class CartController {
    private final CartService service;
    public CartController(CartService s) { service = s; }

    @GetMapping public Cart get(@PathVariable Long customerId) { return service.get(customerId); }

    @PostMapping("/items")
    public Cart add(@PathVariable Long customerId, @Valid @RequestBody CartItemRequest r) {
        return service.add(customerId, r.productId(), r.quantity());
    }
    @PutMapping("/items/{productId}")
    public Cart update(@PathVariable Long customerId, @PathVariable Long productId, @Valid @RequestBody QuantityRequest r) {
        return service.updateQuantity(customerId, productId, r.quantity());
    }
    @DeleteMapping("/items/{productId}")
    public Cart remove(@PathVariable Long customerId, @PathVariable Long productId) { return service.remove(customerId, productId); }
}

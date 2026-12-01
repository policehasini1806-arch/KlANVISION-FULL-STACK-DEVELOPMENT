package com.ecommerce.controller;

import com.ecommerce.dto.PlaceOrderRequest;
import com.ecommerce.entity.Order;
import com.ecommerce.entity.OrderStatus;
import com.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController @RequestMapping("/api/orders")
public class OrderController {
    private final OrderService service;
    public OrderController(OrderService s) { service = s; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Order place(@Valid @RequestBody PlaceOrderRequest r) { return service.place(r.customerId(), r.deliveryAddress()); }

    @GetMapping public List<Order> all() { return service.all(); }
    @GetMapping("/customer/{customerId}") public List<Order> forCustomer(@PathVariable Long customerId) { return service.forCustomer(customerId); }
    @GetMapping("/{id}") public Order one(@PathVariable Long id) { return service.find(id); }

    @PutMapping("/{id}/cancel") public Order cancel(@PathVariable Long id) { return service.cancel(id); }
    @PutMapping("/{id}/status") public Order status(@PathVariable Long id, @RequestParam OrderStatus status) { return service.updateStatus(id, status); }
}

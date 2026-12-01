package com.ecommerce.controller;

import com.ecommerce.dto.CustomerUpdateRequest;
import com.ecommerce.entity.Customer;
import com.ecommerce.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController @RequestMapping("/api/customers")
public class CustomerController {
    private final CustomerService service;
    public CustomerController(CustomerService s) { service = s; }

    @GetMapping public List<Customer> all() { return service.findAll(); }
    @GetMapping("/{id}") public Customer one(@PathVariable Long id) { return service.findById(id); }
    @PutMapping("/{id}") public Customer update(@PathVariable Long id, @Valid @RequestBody CustomerUpdateRequest r) { return service.update(id, r); }
}

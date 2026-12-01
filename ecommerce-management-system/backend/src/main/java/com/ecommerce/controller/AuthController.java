package com.ecommerce.controller;

import com.ecommerce.dto.AuthResponse;
import com.ecommerce.dto.CustomerRequest;
import com.ecommerce.dto.LoginRequest;
import com.ecommerce.entity.Customer;
import com.ecommerce.entity.Role;
import com.ecommerce.entity.User;
import com.ecommerce.repository.CustomerRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final CustomerRepository customers;
    private final CustomerService customerService;
    private final PasswordEncoder enc;

    public AuthController(UserRepository u, CustomerRepository c, CustomerService cs, PasswordEncoder e) {
        users = u; customers = c; customerService = cs; enc = e;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest r) {
        User u = users.findByEmail(r.email())
            .filter(x -> enc.matches(r.password(), x.getPassword()))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        Long profileId = null; String name = "Admin";
        if (u.getRole() == Role.CUSTOMER) {
            Customer c = customers.findByUserId(u.getId()).orElseThrow();
            profileId = c.getId(); name = c.getName();
        }
        return new AuthResponse(u.getId(), u.getRole().name(), profileId, name, u.getEmail());
    }

    @PostMapping("/register") @ResponseStatus(HttpStatus.CREATED)
    public Customer register(@Valid @RequestBody CustomerRequest r) { return customerService.register(r); }
}

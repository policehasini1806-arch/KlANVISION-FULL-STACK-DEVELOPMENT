package com.ecommerce.service;

import com.ecommerce.dto.CustomerRequest;
import com.ecommerce.dto.CustomerUpdateRequest;
import com.ecommerce.entity.Cart;
import com.ecommerce.entity.Customer;
import com.ecommerce.entity.Role;
import com.ecommerce.entity.User;
import com.ecommerce.exception.ConflictException;
import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.CustomerRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CustomerService {
    private final CustomerRepository customers;
    private final UserRepository users;
    private final CartRepository carts;
    private final PasswordEncoder enc;

    public CustomerService(CustomerRepository c, UserRepository u, CartRepository ca, PasswordEncoder e) {
        customers = c; users = u; carts = ca; enc = e;
    }

    @Transactional
    public Customer register(CustomerRequest r) {
        if (users.existsByEmail(r.email())) throw new ConflictException("Email already registered");
        User u = new User();
        u.setEmail(r.email()); u.setPassword(enc.encode(r.password())); u.setRole(Role.CUSTOMER);
        users.save(u);
        Customer c = new Customer();
        c.setUser(u); c.setName(r.name().trim()); c.setEmail(r.email());
        c.setPhone(r.phone()); c.setAddress(r.address().trim());
        customers.save(c);
        Cart cart = new Cart();
        cart.setCustomer(c);
        carts.save(cart);
        return c;
    }

    @Transactional
    public Customer update(Long id, CustomerUpdateRequest r) {
        Customer c = findById(id);
        c.setName(r.name().trim()); c.setPhone(r.phone()); c.setAddress(r.address().trim());
        return customers.save(c);
    }

    public List<Customer> findAll() { return customers.findAll(); }
    public Customer findById(Long id) {
        return customers.findById(id).orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
    }
}

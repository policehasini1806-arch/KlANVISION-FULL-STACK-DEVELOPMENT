package com.ecommerce.service;

import com.ecommerce.entity.Cart;
import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.Customer;
import com.ecommerce.entity.Product;
import com.ecommerce.repository.CartRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CartService {
    private final CartRepository carts;
    private final ProductService productService;
    private final CustomerService customerService;

    public CartService(CartRepository c, ProductService p, CustomerService cs) { carts = c; productService = p; customerService = cs; }

    private Cart cartFor(Long customerId) {
        return carts.findByCustomerId(customerId).orElseGet(() -> {
            Customer c = customerService.findById(customerId);
            Cart cart = new Cart();
            cart.setCustomer(c);
            return carts.save(cart);
        });
    }

    private CartItem find(Cart cart, Long productId) {
        return cart.getItems().stream().filter(i -> i.getProduct().getId().equals(productId)).findFirst().orElse(null);
    }

    private void checkStock(Product p, int wanted) {
        if (p.getQuantity() <= 0) throw new IllegalArgumentException(p.getName() + " is out of stock");
        if (wanted > p.getQuantity())
            throw new IllegalArgumentException("Only " + p.getQuantity() + " unit(s) of " + p.getName() + " in stock");
    }

    @Transactional
    public Cart get(Long customerId) { return cartFor(customerId); }

    @Transactional
    public Cart add(Long customerId, Long productId, int qty) {
        Product p = productService.findById(productId);
        Cart cart = cartFor(customerId);
        CartItem item = find(cart, productId);
        int newQty = (item == null ? 0 : item.getQuantity()) + qty;
        checkStock(p, newQty);
        if (item == null) {
            item = new CartItem();
            item.setCart(cart); item.setProduct(p); item.setQuantity(newQty);
            cart.getItems().add(item);
        } else {
            item.setQuantity(newQty);
        }
        return carts.saveAndFlush(cart);
    }

    @Transactional
    public Cart updateQuantity(Long customerId, Long productId, int qty) {
        Product p = productService.findById(productId);
        Cart cart = cartFor(customerId);
        CartItem item = find(cart, productId);
        if (item == null) throw new IllegalArgumentException("Item is not in the cart");
        checkStock(p, qty);
        item.setQuantity(qty);
        return carts.saveAndFlush(cart);
    }

    @Transactional
    public Cart remove(Long customerId, Long productId) {
        Cart cart = cartFor(customerId);
        cart.getItems().removeIf(i -> i.getProduct().getId().equals(productId));
        return carts.saveAndFlush(cart);
    }
}

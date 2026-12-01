package com.ecommerce.service;

import com.ecommerce.entity.Cart;
import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.Customer;
import com.ecommerce.entity.Order;
import com.ecommerce.entity.OrderItem;
import com.ecommerce.entity.OrderStatus;
import com.ecommerce.entity.Product;
import com.ecommerce.exception.ConflictException;
import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {
    private final OrderRepository orders;
    private final CartRepository carts;
    private final ProductRepository products;
    private final CustomerService customerService;

    public OrderService(OrderRepository o, CartRepository c, ProductRepository p, CustomerService cs) {
        orders = o; carts = c; products = p; customerService = cs;
    }

    /**
     * Places an order from the customer's cart. Everything happens in ONE transaction:
     * stock decrease (per item), order + items insert, cart clear.
     * If any item lacks stock, an exception is thrown and the whole transaction rolls back
     * (no stock is changed, no order is saved, the cart stays as it was).
     */
    @Transactional
    public Order place(Long customerId, String deliveryAddress) {
        Customer customer = customerService.findById(customerId);
        Cart cart = carts.findByCustomerId(customerId).orElseThrow(() -> new IllegalArgumentException("Your cart is empty"));
        if (cart.getItems().isEmpty()) throw new IllegalArgumentException("Your cart is empty");

        String address = (deliveryAddress == null || deliveryAddress.isBlank()) ? customer.getAddress() : deliveryAddress.trim();
        Order order = new Order();
        order.setCustomer(customer);
        order.setDeliveryAddress(address);
        order.setStatus(OrderStatus.PLACED);

        BigDecimal total = BigDecimal.ZERO;
        for (CartItem ci : cart.getItems()) {
            Product p = ci.getProduct();
            // atomic "UPDATE ... WHERE quantity >= qty": returns 0 if stock is not enough
            if (products.decreaseStock(p.getId(), ci.getQuantity()) == 0)
                throw new ConflictException("Insufficient stock for " + p.getName());
            OrderItem oi = new OrderItem();
            oi.setOrder(order); oi.setProduct(p); oi.setProductName(p.getName());
            oi.setUnitPrice(p.getPrice()); oi.setQuantity(ci.getQuantity());
            order.getItems().add(oi);
            total = total.add(p.getPrice().multiply(BigDecimal.valueOf(ci.getQuantity())));
        }
        order.setTotalAmount(total);
        cart.getItems().clear(); // orphanRemoval deletes the cart rows
        return orders.save(order);
    }

    /**
     * Cancels an order and gives the stock back exactly once:
     * the order row is locked, already-cancelled orders are rejected, and a stockRestored flag is stored with the order.
     */
    @Transactional
    public Order cancel(Long id) {
        Order order = orders.findForUpdate(id).orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        if (order.getStatus() == OrderStatus.CANCELLED) throw new ConflictException("Order is already cancelled");
        if (order.getStatus() != OrderStatus.PLACED && order.getStatus() != OrderStatus.PROCESSING)
            throw new IllegalArgumentException("A " + order.getStatus() + " order can no longer be cancelled");
        if (!order.isStockRestored()) {
            for (OrderItem oi : order.getItems()) products.increaseStock(oi.getProduct().getId(), oi.getQuantity());
            order.setStockRestored(true);
        }
        order.setStatus(OrderStatus.CANCELLED);
        return orders.save(order);
    }

    /** Admin status flow: PLACED -> PROCESSING -> SHIPPED -> DELIVERED (one step at a time). CANCELLED goes through cancel(). */
    @Transactional
    public Order updateStatus(Long id, OrderStatus next) {
        if (next == OrderStatus.CANCELLED) return cancel(id);
        Order order = orders.findForUpdate(id).orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        OrderStatus cur = order.getStatus();
        if (cur == OrderStatus.CANCELLED || cur == OrderStatus.DELIVERED)
            throw new IllegalArgumentException("Order is already " + cur);
        if (next.ordinal() != cur.ordinal() + 1)
            throw new IllegalArgumentException("Invalid status change: " + cur + " to " + next);
        order.setStatus(next);
        return orders.save(order);
    }

    public Order find(Long id) {
        return orders.findById(id).orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }
    public List<Order> all() { return orders.findAllByOrderByIdDesc(); }
    public List<Order> forCustomer(Long customerId) { return orders.findByCustomerIdOrderByIdDesc(customerId); }
}

package com.ecommerce.service;

import com.ecommerce.dto.ProductRequest;
import com.ecommerce.entity.Product;
import com.ecommerce.exception.ConflictException;
import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository products;
    private final CartRepository carts;
    private final OrderRepository orders;

    public ProductService(ProductRepository p, CartRepository c, OrderRepository o) { products = p; carts = c; orders = o; }

    @Transactional
    public Product create(ProductRequest r) {
        String code = r.productCode().trim().toUpperCase();
        if (products.existsByProductCode(code)) throw new ConflictException("Product ID " + code + " already exists");
        Product p = new Product();
        p.setProductCode(code);
        fill(p, r);
        return products.save(p);
    }

    /** Product ID (code) cannot be changed after creation. */
    @Transactional
    public Product update(Long id, ProductRequest r) {
        Product p = findById(id);
        fill(p, r);
        return products.save(p);
    }

    private void fill(Product p, ProductRequest r) {
        p.setName(r.name().trim()); p.setCategory(r.category().trim());
        p.setPrice(r.price()); p.setQuantity(r.quantity()); p.setDescription(r.description());
    }

    @Transactional
    public void delete(Long id) {
        Product p = findById(id);
        if (orders.existsByProductId(id))
            throw new ConflictException("This product appears in past orders and cannot be deleted. Set its quantity to 0 instead.");
        carts.deleteItemsByProductId(id); // remove it from any carts first
        products.delete(p);
    }

    public Product findById(Long id) {
        return products.findById(id).orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }
    public List<Product> search(String q, String category) {
        return products.search(q == null ? "" : q.trim(), category == null ? "" : category.trim());
    }
    public List<String> categories() { return products.categories(); }
}

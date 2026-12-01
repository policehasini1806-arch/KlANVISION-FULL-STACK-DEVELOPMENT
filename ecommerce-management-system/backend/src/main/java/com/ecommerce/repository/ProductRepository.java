package com.ecommerce.repository;

import com.ecommerce.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    boolean existsByProductCode(String productCode);

    /** q matches name, category or product ID; category narrows by category. Both optional (pass ""). */
    @Query("SELECT p FROM Product p WHERE " +
           "(LOWER(p.name) LIKE LOWER(CONCAT('%', :q, '%')) OR LOWER(p.category) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(p.productCode) LIKE LOWER(CONCAT('%', :q, '%'))) " +
           "AND LOWER(p.category) LIKE LOWER(CONCAT('%', :category, '%')) ORDER BY p.name")
    List<Product> search(@Param("q") String q, @Param("category") String category);

    @Query("SELECT DISTINCT p.category FROM Product p ORDER BY p.category")
    List<String> categories();

    /** Atomic: only succeeds (returns 1) if enough stock is still there, so stock can never go negative. */
    @Modifying(flushAutomatically = true)
    @Query("UPDATE Product p SET p.quantity = p.quantity - :qty WHERE p.id = :id AND p.quantity >= :qty")
    int decreaseStock(@Param("id") Long id, @Param("qty") int qty);

    @Modifying(flushAutomatically = true)
    @Query("UPDATE Product p SET p.quantity = p.quantity + :qty WHERE p.id = :id")
    int increaseStock(@Param("id") Long id, @Param("qty") int qty);
}

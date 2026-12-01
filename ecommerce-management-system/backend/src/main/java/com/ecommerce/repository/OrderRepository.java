package com.ecommerce.repository;

import com.ecommerce.entity.Order;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findAllByOrderByIdDesc();
    List<Order> findByCustomerIdOrderByIdDesc(Long customerId);

    /** Row lock: two simultaneous cancel requests for the same order are processed one after the other. */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT o FROM CustomerOrder o WHERE o.id = :id")
    Optional<Order> findForUpdate(@Param("id") Long id);

    @Query("SELECT COUNT(i) > 0 FROM OrderItem i WHERE i.product.id = :productId")
    boolean existsByProductId(@Param("productId") Long productId);
}

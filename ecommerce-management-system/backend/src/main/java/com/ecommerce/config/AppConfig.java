package com.ecommerce.config;

import com.ecommerce.entity.Product;
import com.ecommerce.entity.Role;
import com.ecommerce.entity.User;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.math.BigDecimal;

@Configuration
public class AppConfig implements WebMvcConfigurer {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Override
    public void addCorsMappings(CorsRegistry r) {
        r.addMapping("/api/**").allowedOrigins("http://localhost:5173", "http://localhost:3000")
         .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
    }

    /** Seeds admin (admin@shop.com / admin123) and a few demo products on first start. */
    @Bean CommandLineRunner seed(UserRepository users, ProductRepository products, PasswordEncoder enc) {
        return args -> {
            if (!users.existsByEmail("admin@shop.com")) {
                User u = new User();
                u.setEmail("admin@shop.com");
                u.setPassword(enc.encode("admin123"));
                u.setRole(Role.ADMIN);
                users.save(u);
            }
            if (products.count() == 0) {
                add(products, "P1001", "Wireless Mouse", "Electronics", "799.00", 25, "2.4 GHz wireless optical mouse");
                add(products, "P1002", "Mechanical Keyboard", "Electronics", "2999.00", 10, "Blue switch mechanical keyboard");
                add(products, "P1003", "Cotton T-Shirt", "Clothing", "499.00", 50, "100% cotton, regular fit");
                add(products, "P1004", "Running Shoes", "Footwear", "2499.00", 8, "Lightweight running shoes");
                add(products, "P1005", "Notebook (Pack of 5)", "Stationery", "249.00", 100, "A5 ruled notebooks");
                add(products, "P1006", "Water Bottle 1L", "Home", "349.00", 3, "Steel insulated bottle");
            }
        };
    }

    private void add(ProductRepository repo, String code, String name, String cat, String price, int qty, String desc) {
        Product p = new Product();
        p.setProductCode(code); p.setName(name); p.setCategory(cat);
        p.setPrice(new BigDecimal(price)); p.setQuantity(qty); p.setDescription(desc);
        repo.save(p);
    }
}

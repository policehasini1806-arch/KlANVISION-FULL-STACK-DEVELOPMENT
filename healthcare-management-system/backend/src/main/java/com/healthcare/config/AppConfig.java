package com.healthcare.config;

import com.healthcare.entity.Role;
import com.healthcare.entity.User;
import com.healthcare.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
public class AppConfig implements WebMvcConfigurer {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Override
    public void addCorsMappings(CorsRegistry r) {
        r.addMapping("/api/**").allowedOrigins("http://localhost:5173", "http://localhost:3000")
         .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
    }

    /** Creates a default admin: admin@health.com / admin123 */
    @Bean CommandLineRunner seedAdmin(UserRepository users, PasswordEncoder enc) {
        return args -> {
            if (!users.existsByEmail("admin@health.com")) {
                User u = new User();
                u.setEmail("admin@health.com");
                u.setPassword(enc.encode("admin123"));
                u.setRole(Role.ADMIN);
                users.save(u);
            }
        };
    }
}

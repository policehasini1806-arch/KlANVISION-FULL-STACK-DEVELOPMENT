package com.jobportal.config;

import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class AppConfig implements WebMvcConfigurer {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Override
    public void addCorsMappings(CorsRegistry r) {
        r.addMapping("/api/**").allowedOrigins("http://localhost:5173", "http://localhost:3000")
         .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
    }

    /** Default admin: admin@jobportal.com / admin123 */
    @Bean CommandLineRunner seedAdmin(UserRepository users, PasswordEncoder enc) {
        return args -> {
            if (!users.existsByEmail("admin@jobportal.com")) {
                User u = new User();
                u.setEmail("admin@jobportal.com");
                u.setPassword(enc.encode("admin123"));
                u.setRole(Role.ADMIN);
                users.save(u);
            }
        };
    }
}

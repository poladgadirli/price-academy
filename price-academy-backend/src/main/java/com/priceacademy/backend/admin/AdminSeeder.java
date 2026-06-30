package com.priceacademy.backend.admin;

import com.priceacademy.backend.config.AdminProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final AdminProperties adminProperties;

    @Override
    public void run(String... args) {
        if (adminUserRepository.existsByEmail(adminProperties.getEmail())) {
            return;
        }

        AdminUser adminUser = new AdminUser();
        adminUser.setEmail(adminProperties.getEmail());
        adminUser.setPassword(passwordEncoder.encode(adminProperties.getPassword()));

        adminUserRepository.save(adminUser);
    }
}
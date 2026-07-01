package com.priceacademy.backend.auth;

import com.priceacademy.backend.admin.AdminUser;
import com.priceacademy.backend.admin.AdminUserRepository;
import com.priceacademy.backend.auth.dto.AuthResponse;
import com.priceacademy.backend.auth.dto.LoginRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse login(LoginRequest request) {
        AdminUser adminUser = adminUserRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        boolean passwordMatches = passwordEncoder.matches(
                request.password(),
                adminUser.getPassword()
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(adminUser.getEmail());

        return new AuthResponse(token, "Bearer");
    }
}
package com.priceacademy.backend.config;

import com.priceacademy.backend.auth.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**"
                        ).permitAll()

                        .requestMatchers("/api/auth/login").permitAll()

                        // Public GET endpoints
                        .requestMatchers(HttpMethod.GET, "/api/programs", "/api/programs/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/teachers", "/api/teachers/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/teacher-images/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/student-success/**").permitAll()

                        .requestMatchers(HttpMethod.POST, "/api/student-success/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/student-success/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/student-success/**").hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/lesson-samples", "/api/lesson-samples/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/lesson-explanations", "/api/lesson-explanations/**").permitAll()

                        // Admin-only lesson samples
                        .requestMatchers(HttpMethod.POST, "/api/lesson-samples", "/api/lesson-samples/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/lesson-samples/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/lesson-samples/**").hasRole("ADMIN")

                        // Admin-only lesson explanations
                        .requestMatchers(HttpMethod.POST, "/api/lesson-explanations", "/api/lesson-explanations/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/lesson-explanations/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/lesson-explanations/**").hasRole("ADMIN")
                        
                        .requestMatchers(HttpMethod.GET, "/api/entertainments", "/api/entertainments/**").permitAll()

                        .requestMatchers(HttpMethod.POST, "/api/entertainments", "/api/entertainments/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/entertainments/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/entertainments/**").hasRole("ADMIN")

                        // Public quiz reads
                        .requestMatchers(HttpMethod.GET, "/api/quizzes", "/api/quizzes/**").permitAll()

                        // Admin-only quiz writes
                        .requestMatchers(HttpMethod.POST, "/api/quizzes", "/api/quizzes/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/quizzes/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PATCH, "/api/quizzes/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/quizzes/**").hasRole("ADMIN")

                        // Everything else requires JWT
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

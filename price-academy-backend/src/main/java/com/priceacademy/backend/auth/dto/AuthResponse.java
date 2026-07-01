package com.priceacademy.backend.auth.dto;

public record AuthResponse(
        String accessToken,
        String tokenType
) {
}
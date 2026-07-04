package com.priceacademy.backend.entertainment.dto.request;

import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateEntertainmentRequest {

    private String title;

    private String videoUrl;

    @Min(value = 1, message = "Display order must be at least 1")
    private Integer displayOrder;

    private Boolean showOnMainPage;

    private Long programId;
}
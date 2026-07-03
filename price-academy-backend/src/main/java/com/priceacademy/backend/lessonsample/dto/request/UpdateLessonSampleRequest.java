package com.priceacademy.backend.lessonsample.dto.request;

import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateLessonSampleRequest {

    private String title;

    private String youtubeUrl;

    @Min(value = 1, message = "Display order must be at least 1")
    private Integer displayOrder;

    private Boolean showOnMainPage;

    private Long programId;
}
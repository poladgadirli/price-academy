package com.priceacademy.backend.lessonexplanation.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateLessonExplanationRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "YouTube URL is required")
    private String youtubeUrl;

    @NotNull(message = "Display order is required")
    @Min(value = 1, message = "Display order must be at least 1")
    private Integer displayOrder;

    @NotNull(message = "Show on main page is required")
    private Boolean showOnMainPage;

    @NotNull(message = "Program ID is required")
    private Long programId;
}
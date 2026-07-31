package com.priceacademy.backend.quiz.dto.request;

import com.priceacademy.backend.quiz.CorrectOption;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateQuizRequest {

    @NotNull
    private Long programId;

    @NotBlank
    private String title;

    @NotBlank
    private String description;

    @NotBlank
    private String youtubeUrl;

    @NotBlank
    private String optionA;

    @NotBlank
    private String optionB;

    @NotBlank
    private String optionC;

    @NotNull
    private CorrectOption correctOption;

    private String explanation;

    @NotNull
    @Min(1)
    private Integer displayOrder;

    @NotNull
    private Boolean showOnMainPage;

    private Boolean active;
}

package com.priceacademy.backend.quiz.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GetQuizzesByProgramIdResponse {

    private Long id;

    private String title;

    private String description;

    private Boolean active;
}
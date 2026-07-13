package com.priceacademy.backend.quiz.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GetAllQuizzesResponse {

    private Long id;

    private Long programId;

    private String programName;

    private String title;

    private Boolean active;
}
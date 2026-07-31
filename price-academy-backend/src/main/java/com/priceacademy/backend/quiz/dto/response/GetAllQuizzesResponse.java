package com.priceacademy.backend.quiz.dto.response;

import com.priceacademy.backend.quiz.CorrectOption;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GetAllQuizzesResponse {

    private Long id;

    private Long programId;

    private String programName;

    private String title;

    private String description;

    private String youtubeUrl;

    private String optionA;

    private String optionB;

    private String optionC;

    private CorrectOption correctOption;

    private String explanation;

    private Integer displayOrder;

    private Boolean showOnMainPage;

    private Boolean active;
}

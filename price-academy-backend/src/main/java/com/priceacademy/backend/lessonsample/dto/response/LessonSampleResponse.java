package com.priceacademy.backend.lessonsample.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class LessonSampleResponse {

    private Long id;

    private String title;

    private String youtubeUrl;

    private Integer displayOrder;

    private Boolean showOnMainPage;

    private Long programId;

    private String programName;
}
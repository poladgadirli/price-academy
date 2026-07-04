package com.priceacademy.backend.entertainment.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class EntertainmentResponse {

    private Long id;

    private String title;

    private String videoUrl;

    private Integer displayOrder;

    private Boolean showOnMainPage;

    private Long programId;

    private String programName;
}
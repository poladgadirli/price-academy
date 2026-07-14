package com.priceacademy.backend.teacher.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class TeacherDetailResponse {

    private Long id;

    private String fullName;

    private String title;

    private String bio;

    private String imageUrl;

    private Integer displayOrder;
}

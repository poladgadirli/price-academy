package com.priceacademy.backend.studentsuccess.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class StudentSuccessDetailResponse {

    private Long id;
    private String studentName;
    private String studentImageUrl;
    private String achievementImageUrl;
    private String title;
    private String description;
    private String youtubeUrl;
    private Integer displayOrder;
}

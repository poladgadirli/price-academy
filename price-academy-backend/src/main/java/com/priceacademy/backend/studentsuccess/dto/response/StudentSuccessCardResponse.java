package com.priceacademy.backend.studentsuccess.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class StudentSuccessCardResponse {

    private Long id;
    private String studentName;
    private String studentImageUrl;
    private String title;
    private Integer displayOrder;
}

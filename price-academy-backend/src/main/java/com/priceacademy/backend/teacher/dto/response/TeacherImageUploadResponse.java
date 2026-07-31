package com.priceacademy.backend.teacher.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class TeacherImageUploadResponse {

    private String imageUrl;
}
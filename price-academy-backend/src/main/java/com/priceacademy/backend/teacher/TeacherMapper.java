package com.priceacademy.backend.teacher;

import com.priceacademy.backend.teacher.dto.request.CreateTeacherRequest;
import com.priceacademy.backend.teacher.dto.request.UpdateTeacherRequest;
import com.priceacademy.backend.teacher.dto.response.TeacherCardResponse;
import com.priceacademy.backend.teacher.dto.response.TeacherDetailResponse;
import org.springframework.stereotype.Component;

@Component
public class TeacherMapper {

    public Teacher toEntity(CreateTeacherRequest request) {
        Teacher teacher = new Teacher();

        teacher.setFullName(request.getFullName());
        teacher.setTitle(request.getTitle());
        teacher.setBio(request.getBio());
        teacher.setImageUrl(request.getImageUrl());

        if (request.getDisplayOrder() != null) {
            teacher.setDisplayOrder(request.getDisplayOrder());
        }

        return teacher;
    }

    public TeacherCardResponse toCardResponse(Teacher teacher) {
        return TeacherCardResponse.builder()
                .id(teacher.getId())
                .fullName(teacher.getFullName())
                .title(teacher.getTitle())
                .bio(teacher.getBio())
                .imageUrl(teacher.getImageUrl())
                .displayOrder(teacher.getDisplayOrder())
                .build();
    }

    public TeacherDetailResponse toDetailResponse(Teacher teacher) {
        return TeacherDetailResponse.builder()
                .id(teacher.getId())
                .fullName(teacher.getFullName())
                .title(teacher.getTitle())
                .bio(teacher.getBio())
                .imageUrl(teacher.getImageUrl())
                .displayOrder(teacher.getDisplayOrder())
                .build();
    }

    public void updateEntity(Teacher teacher, UpdateTeacherRequest request) {
        if (request.getFullName() != null) {
            teacher.setFullName(request.getFullName());
        }

        if (request.getTitle() != null) {
            teacher.setTitle(request.getTitle());
        }

        if (request.getBio() != null) {
            teacher.setBio(request.getBio());
        }

        if (request.getImageUrl() != null) {
            teacher.setImageUrl(request.getImageUrl());
        }
    }
}

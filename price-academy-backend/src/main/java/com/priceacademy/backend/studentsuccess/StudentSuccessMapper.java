package com.priceacademy.backend.studentsuccess;

import com.priceacademy.backend.studentsuccess.dto.request.CreateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.request.UpdateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessCardResponse;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessDetailResponse;
import org.springframework.stereotype.Component;

@Component
public class StudentSuccessMapper {

    public StudentSuccess toEntity(CreateStudentSuccessRequest request) {
        StudentSuccess entity = new StudentSuccess();
        entity.setStudentName(request.getStudentName());
        entity.setTitle(request.getTitle());
        entity.setDescription(request.getDescription());
        entity.setYoutubeUrl(request.getYoutubeUrl());
        entity.setDisplayOrder(request.getDisplayOrder());
        return entity;
    }

    public StudentSuccessCardResponse toCardResponse(StudentSuccess entity) {
        return StudentSuccessCardResponse.builder()
                .id(entity.getId())
                .studentName(entity.getStudentName())
                .studentImageUrl(entity.getStudentImageUrl())
                .title(entity.getTitle())
                .displayOrder(entity.getDisplayOrder())
                .build();
    }

    public StudentSuccessDetailResponse toDetailResponse(StudentSuccess entity) {
        return StudentSuccessDetailResponse.builder()
                .id(entity.getId())
                .studentName(entity.getStudentName())
                .studentImageUrl(entity.getStudentImageUrl())
                .achievementImageUrl(entity.getAchievementImageUrl())
                .title(entity.getTitle())
                .description(entity.getDescription())
                .youtubeUrl(entity.getYoutubeUrl())
                .displayOrder(entity.getDisplayOrder())
                .build();
    }

    public void updateEntity(StudentSuccess entity, UpdateStudentSuccessRequest request) {
        if (request.getStudentName() != null) {
            entity.setStudentName(request.getStudentName());
        }
        if (request.getTitle() != null) {
            entity.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            entity.setDescription(request.getDescription());
        }
        if (request.getYoutubeUrl() != null) {
            entity.setYoutubeUrl(request.getYoutubeUrl());
        }
    }
}

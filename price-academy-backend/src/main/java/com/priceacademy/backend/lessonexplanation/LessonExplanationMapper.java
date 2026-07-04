package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.lessonexplanation.dto.request.CreateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.request.UpdateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.response.LessonExplanationResponse;
import org.springframework.stereotype.Component;

@Component
public class LessonExplanationMapper {

    public LessonExplanation toEntity(CreateLessonExplanationRequest request) {
        LessonExplanation lessonExplanation = new LessonExplanation();

        lessonExplanation.setTitle(request.getTitle());
        lessonExplanation.setYoutubeUrl(request.getYoutubeUrl());
        lessonExplanation.setDisplayOrder(request.getDisplayOrder());
        lessonExplanation.setShowOnMainPage(request.getShowOnMainPage());

        return lessonExplanation;
    }

    public void updateEntity(LessonExplanation lessonExplanation, UpdateLessonExplanationRequest request) {
        if (request.getTitle() != null) {
            lessonExplanation.setTitle(request.getTitle());
        }

        if (request.getYoutubeUrl() != null) {
            lessonExplanation.setYoutubeUrl(request.getYoutubeUrl());
        }

        if (request.getDisplayOrder() != null) {
            lessonExplanation.setDisplayOrder(request.getDisplayOrder());
        }

        if (request.getShowOnMainPage() != null) {
            lessonExplanation.setShowOnMainPage(request.getShowOnMainPage());
        }
    }

    public LessonExplanationResponse toResponse(LessonExplanation lessonExplanation) {
        return LessonExplanationResponse.builder()
                .id(lessonExplanation.getId())
                .title(lessonExplanation.getTitle())
                .youtubeUrl(lessonExplanation.getYoutubeUrl())
                .displayOrder(lessonExplanation.getDisplayOrder())
                .showOnMainPage(lessonExplanation.getShowOnMainPage())
                .programId(lessonExplanation.getProgram().getId())
                .programName(lessonExplanation.getProgram().getName())
                .build();
    }
}
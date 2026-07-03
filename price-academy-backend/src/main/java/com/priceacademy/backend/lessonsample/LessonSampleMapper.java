package com.priceacademy.backend.lessonsample;

import com.priceacademy.backend.lessonsample.dto.request.CreateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.request.UpdateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.response.LessonSampleResponse;
import org.springframework.stereotype.Component;

@Component
public class LessonSampleMapper {

    public LessonSample toEntity(CreateLessonSampleRequest request) {
        LessonSample lessonSample = new LessonSample();

        lessonSample.setTitle(request.getTitle());
        lessonSample.setYoutubeUrl(request.getYoutubeUrl());
        lessonSample.setDisplayOrder(request.getDisplayOrder());
        lessonSample.setShowOnMainPage(request.getShowOnMainPage());

        return lessonSample;
    }

    public void updateEntity(LessonSample lessonSample, UpdateLessonSampleRequest request) {
        if (request.getTitle() != null) {
            lessonSample.setTitle(request.getTitle());
        }

        if (request.getYoutubeUrl() != null) {
            lessonSample.setYoutubeUrl(request.getYoutubeUrl());
        }

        if (request.getDisplayOrder() != null) {
            lessonSample.setDisplayOrder(request.getDisplayOrder());
        }

        if (request.getShowOnMainPage() != null) {
            lessonSample.setShowOnMainPage(request.getShowOnMainPage());
        }
    }

    public LessonSampleResponse toResponse(LessonSample lessonSample) {
        return LessonSampleResponse.builder()
                .id(lessonSample.getId())
                .title(lessonSample.getTitle())
                .youtubeUrl(lessonSample.getYoutubeUrl())
                .displayOrder(lessonSample.getDisplayOrder())
                .showOnMainPage(lessonSample.getShowOnMainPage())
                .programId(lessonSample.getProgram().getId())
                .programName(lessonSample.getProgram().getName())
                .build();
    }
}
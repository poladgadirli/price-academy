package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.lessonexplanation.dto.request.CreateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.request.UpdateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.response.LessonExplanationResponse;

import java.util.List;

public interface LessonExplanationService {

    List<LessonExplanationResponse> getAll(Long programId);

    List<LessonExplanationResponse> getMainPageExplanations();

    LessonExplanationResponse getById(Long id);

    void create(CreateLessonExplanationRequest request);

    void update(Long id, UpdateLessonExplanationRequest request);

    void delete(Long id);
}
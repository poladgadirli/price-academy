package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.lessonexplanation.dto.request.CreateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.request.UpdateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.response.LessonExplanationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface LessonExplanationService {

    Page<LessonExplanationResponse> getAll(Long programId, Pageable pageable);

    List<LessonExplanationResponse> getMainPageExplanations();

    LessonExplanationResponse getById(Long id);

    void create(CreateLessonExplanationRequest request);

    void update(Long id, UpdateLessonExplanationRequest request);

    void delete(Long id);
}

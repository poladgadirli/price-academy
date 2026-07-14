package com.priceacademy.backend.lessonsample;

import com.priceacademy.backend.lessonsample.dto.request.CreateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.request.UpdateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.response.LessonSampleResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface LessonSampleService {

    Page<LessonSampleResponse> getAll(Long programId, Pageable pageable);

    Page<LessonSampleResponse> getMainPageSamples(Boolean showOnMainPage, Pageable pageable);

    LessonSampleResponse getById(Long id);

    void create(CreateLessonSampleRequest request);

    void update(Long id, UpdateLessonSampleRequest request);

    void delete(Long id);
}

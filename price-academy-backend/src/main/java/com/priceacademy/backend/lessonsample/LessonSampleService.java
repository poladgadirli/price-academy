package com.priceacademy.backend.lessonsample;

import com.priceacademy.backend.lessonsample.dto.request.CreateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.request.UpdateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.response.LessonSampleResponse;

import java.util.List;

public interface LessonSampleService {

    List<LessonSampleResponse> getAll(Long programId);

    List<LessonSampleResponse> getMainPageSamples();

    LessonSampleResponse getById(Long id);

    void create(CreateLessonSampleRequest request);

    void update(Long id, UpdateLessonSampleRequest request);

    void delete(Long id);
}
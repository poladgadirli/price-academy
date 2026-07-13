package com.priceacademy.backend.lessonschedule;

import com.priceacademy.backend.lessonschedule.dto.request.CreateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.request.UpdateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.response.GetAllLessonSchedulesResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonScheduleByIdResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonSchedulesByProgramResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface LessonScheduleService {

    void create(CreateLessonScheduleRequest request);

    void update(Long id, UpdateLessonScheduleRequest request);

    void delete(Long id);

    GetLessonScheduleByIdResponse getById(Long id);

    Page<GetAllLessonSchedulesResponse> getAll(Pageable pageable);

    Page<GetAllLessonSchedulesResponse> getAllActive(Pageable pageable);

    Page<GetLessonSchedulesByProgramResponse> getByProgram(Long programId, Pageable pageable);

    Page<GetAllLessonSchedulesResponse> getByTeacher(Long teacherId, Pageable pageable);
}
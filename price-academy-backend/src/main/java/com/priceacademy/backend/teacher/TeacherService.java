package com.priceacademy.backend.teacher;

import com.priceacademy.backend.teacher.dto.request.CreateTeacherRequest;
import com.priceacademy.backend.teacher.dto.request.UpdateTeacherRequest;
import com.priceacademy.backend.teacher.dto.response.TeacherCardResponse;
import com.priceacademy.backend.teacher.dto.response.TeacherDetailResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TeacherService {

    Page<TeacherCardResponse> getAll(Pageable pageable);

    TeacherDetailResponse getById(Long id);

    void create(CreateTeacherRequest request);

    void update(Long id, UpdateTeacherRequest request);

    void delete(Long id);
}
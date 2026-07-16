package com.priceacademy.backend.studentsuccess;

import com.priceacademy.backend.studentsuccess.dto.request.CreateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.request.UpdateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessCardResponse;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessDetailResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

public interface StudentSuccessService {

    void create(
            CreateStudentSuccessRequest request,
            MultipartFile studentImage,
            MultipartFile achievementImage
    );

    void update(
            Long id,
            UpdateStudentSuccessRequest request,
            MultipartFile studentImage,
            MultipartFile achievementImage
    );

    void delete(Long id);

    Page<StudentSuccessCardResponse> getAll(Pageable pageable);

    StudentSuccessDetailResponse getById(Long id);
}

package com.priceacademy.backend.studentsuccess;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.studentsuccess.dto.request.CreateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.request.UpdateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessCardResponse;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessDetailResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/student-success")
@RequiredArgsConstructor
public class StudentSuccessController {

    private final StudentSuccessService service;

    @GetMapping
    public ResponseEntity<BaseResponse<Page<StudentSuccessCardResponse>>> getAll(
            @ParameterObject
            @PageableDefault(size = 4, sort = "displayOrder", direction = Sort.Direction.ASC)
            Pageable pageable
    ) {
        return ResponseEntity.ok(BaseResponse.success(service.getAll(pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<StudentSuccessDetailResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(service.getById(id)));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<Void>> create(
            @Valid @RequestPart("request") CreateStudentSuccessRequest request,
            @RequestPart(value = "studentImage", required = false) MultipartFile studentImage,
            @RequestPart(value = "achievementImage", required = false) MultipartFile achievementImage
    ) {
        service.create(request, studentImage, achievementImage);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(null, "Student success created successfully"));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<Void>> update(
            @PathVariable Long id,
            @Valid @RequestPart("request") UpdateStudentSuccessRequest request,
            @RequestPart(value = "studentImage", required = false) MultipartFile studentImage,
            @RequestPart(value = "achievementImage", required = false) MultipartFile achievementImage
    ) {
        service.update(id, request, studentImage, achievementImage);
        return ResponseEntity.ok(BaseResponse.success(null, "Student success updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Student success deleted successfully"));
    }
}

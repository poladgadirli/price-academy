package com.priceacademy.backend.teacher;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.teacher.dto.request.CreateTeacherRequest;
import com.priceacademy.backend.teacher.dto.request.UpdateTeacherRequest;
import com.priceacademy.backend.teacher.dto.response.TeacherCardResponse;
import com.priceacademy.backend.teacher.dto.response.TeacherDetailResponse;
import org.springdoc.core.annotations.ParameterObject;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/teachers")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherService teacherService;

    @GetMapping
    public ResponseEntity<BaseResponse<Page<TeacherCardResponse>>> getAll(
            @ParameterObject @PageableDefault(size = 4, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return ResponseEntity.ok(BaseResponse.success(teacherService.getAll(pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<TeacherDetailResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(teacherService.getById(id)));
    }

    @PostMapping
    public ResponseEntity<BaseResponse<Void>> create(@Valid @RequestBody CreateTeacherRequest request) {
        teacherService.create(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(BaseResponse.success(null, "Teacher created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BaseResponse<Void>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTeacherRequest request
    ) {
        teacherService.update(id, request);

        return ResponseEntity.ok(BaseResponse.success(null, "Teacher updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        teacherService.delete(id);

        return ResponseEntity.ok(BaseResponse.success(null, "Teacher deleted successfully"));
    }
}

package com.priceacademy.backend.lessonsample;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.lessonsample.dto.request.CreateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.request.UpdateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.response.LessonSampleResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/lesson-samples")
@RequiredArgsConstructor
public class LessonSampleController {

    private final LessonSampleService lessonSampleService;

    @GetMapping
    public ResponseEntity<BaseResponse<Page<LessonSampleResponse>>> getAll(
            @RequestParam(required = false) Long programId,
            @PageableDefault(size = 16, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return ResponseEntity.ok(BaseResponse.success(lessonSampleService.getAll(programId, pageable)));
    }

    @GetMapping("/main-page")
    public ResponseEntity<BaseResponse<Page<LessonSampleResponse>>> getMainPageSamples(
            @RequestParam(defaultValue = "true") Boolean showOnMainPage,
            @PageableDefault(size = 4, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return ResponseEntity.ok(BaseResponse.success(
                lessonSampleService.getMainPageSamples(showOnMainPage, pageable)
        ));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<LessonSampleResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(lessonSampleService.getById(id)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> create(@Valid @RequestBody CreateLessonSampleRequest request) {
        lessonSampleService.create(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(BaseResponse.success(null, "Lesson sample created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateLessonSampleRequest request
    ) {
        lessonSampleService.update(id, request);

        return ResponseEntity.ok(BaseResponse.success(null, "Lesson sample updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        lessonSampleService.delete(id);

        return ResponseEntity.ok(BaseResponse.success(null, "Lesson sample deleted successfully"));
    }
}

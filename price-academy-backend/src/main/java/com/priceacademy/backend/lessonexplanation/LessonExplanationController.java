package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.lessonexplanation.dto.request.CreateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.request.UpdateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.response.LessonExplanationResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/lesson-explanations")
@RequiredArgsConstructor
public class LessonExplanationController {

    private final LessonExplanationService lessonExplanationService;

    @GetMapping
    public BaseResponse<Page<LessonExplanationResponse>> getAll(
            @RequestParam(required = false) Long programId,
            @PageableDefault(size = 16, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return BaseResponse.success(
                lessonExplanationService.getAll(programId, pageable),
                "Lesson explanations retrieved successfully"
        );
    }

    @GetMapping("/main-page")
    public BaseResponse<Page<LessonExplanationResponse>> getMainPageExplanations(
            @RequestParam(defaultValue = "true") Boolean showOnMainPage,
            @PageableDefault(size = 4, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return BaseResponse.success(
                lessonExplanationService.getMainPageExplanations(showOnMainPage, pageable),
                "Main page lesson explanations retrieved successfully"
        );
    }

    @GetMapping("/{id}")
    public BaseResponse<LessonExplanationResponse> getById(@PathVariable Long id) {
        return BaseResponse.success(
                lessonExplanationService.getById(id),
                "Lesson explanation retrieved successfully"
        );
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse<Void> create(
            @Valid @RequestBody CreateLessonExplanationRequest request
    ) {
        lessonExplanationService.create(request);

        return BaseResponse.success(
                null,
                "Lesson explanation created successfully"
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse<Void> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateLessonExplanationRequest request
    ) {
        lessonExplanationService.update(id, request);

        return BaseResponse.success(
                null,
                "Lesson explanation updated successfully"
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse<Void> delete(@PathVariable Long id) {
        lessonExplanationService.delete(id);

        return BaseResponse.success(
                null,
                "Lesson explanation deleted successfully"
        );
    }
}

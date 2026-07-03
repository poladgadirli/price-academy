package com.priceacademy.backend.lessonsample;

import com.priceacademy.backend.lessonsample.dto.request.CreateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.request.UpdateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.response.LessonSampleResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lesson-samples")
@RequiredArgsConstructor
public class LessonSampleController {

    private final LessonSampleService lessonSampleService;

    @GetMapping
    public List<LessonSampleResponse> getAll(
            @RequestParam(required = false) Long programId
    ) {
        return lessonSampleService.getAll(programId);
    }

    @GetMapping("/main-page")
    public List<LessonSampleResponse> getMainPageSamples() {
        return lessonSampleService.getMainPageSamples();
    }

    @GetMapping("/{id}")
    public LessonSampleResponse getById(@PathVariable Long id) {
        return lessonSampleService.getById(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public void create(@Valid @RequestBody CreateLessonSampleRequest request) {
        lessonSampleService.create(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateLessonSampleRequest request
    ) {
        lessonSampleService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) {
        lessonSampleService.delete(id);
    }
}
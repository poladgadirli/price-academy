package com.priceacademy.backend.lessonschedule;
import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.lessonschedule.dto.request.CreateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.request.UpdateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.response.GetAllLessonSchedulesResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonScheduleByIdResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonSchedulesByProgramResponse;
import com.priceacademy.backend.lessonschedule.LessonScheduleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/lesson-schedules")
@RequiredArgsConstructor
public class LessonScheduleController {

    private final LessonScheduleService lessonScheduleService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse create(@Valid @RequestBody CreateLessonScheduleRequest request) {

        lessonScheduleService.create(request);

        return BaseResponse.success("Lesson schedule created successfully.");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse update(@PathVariable Long id,
                               @Valid @RequestBody UpdateLessonScheduleRequest request) {

        lessonScheduleService.update(id, request);

        return BaseResponse.success("Lesson schedule updated successfully.");
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse delete(@PathVariable Long id) {

        lessonScheduleService.delete(id);

        return BaseResponse.success("Lesson schedule deleted successfully.");
    }

    @GetMapping("/{id}")
    public GetLessonScheduleByIdResponse getById(@PathVariable Long id) {

        return lessonScheduleService.getById(id);
    }

    @GetMapping
    public Page<GetAllLessonSchedulesResponse> getAll(Pageable pageable) {

        return lessonScheduleService.getAll(pageable);
    }

    @GetMapping("/active")
    public Page<GetAllLessonSchedulesResponse> getAllActive(Pageable pageable) {

        return lessonScheduleService.getAllActive(pageable);
    }

    @GetMapping("/program/{programId}")
    public Page<GetLessonSchedulesByProgramResponse> getByProgram(
            @PathVariable Long programId,
            Pageable pageable) {

        return lessonScheduleService.getByProgram(programId, pageable);
    }

    @GetMapping("/teacher/{teacherId}")
    public Page<GetAllLessonSchedulesResponse> getByTeacher(
            @PathVariable Long teacherId,
            Pageable pageable) {

        return lessonScheduleService.getByTeacher(teacherId, pageable);
    }
}
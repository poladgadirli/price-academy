package com.priceacademy.backend.lessonschedule.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.DayOfWeek;
import java.time.LocalTime;

@Getter
@Setter
public class CreateLessonScheduleRequest
{
    @NotNull(message="Program is required")
    private Long programId;

    @NotNull(message = "Teacher is required")
    private Long teacherId;

    @NotNull(message="Start time is required")
    private LocalTime startTime;

    @NotNull(message="End time is required")
    private LocalTime endTime;

    @NotNull(message = "Day of week is required")
    private DayOfWeek dayOfWeek;

    @NotNull(message = "Maximum student count is required")
    @Min(value = 1, message = "Maximum student count must be greater than 0")
    private Integer maxStudentCount;

    private Boolean active = true;
}

package com.priceacademy.backend.lessonschedule.dto.request;

import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;

import java.time.DayOfWeek;
import java.time.LocalTime;

@Getter
@Setter
public class UpdateLessonScheduleRequest
{
    private Long programId;

    private Long teacherId;

    private DayOfWeek dayOfWeek;

    private LocalTime startTime;

    private LocalTime endTime;

    @Min(value = 1, message = "Maximum student count must be greater than 0")
    private Integer maxStudentCount;

    private Boolean active;
}

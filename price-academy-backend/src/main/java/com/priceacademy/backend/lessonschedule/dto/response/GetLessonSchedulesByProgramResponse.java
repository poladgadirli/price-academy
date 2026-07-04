package com.priceacademy.backend.lessonschedule.dto.response;

import lombok.Getter;
import lombok.Setter;

import java.time.DayOfWeek;
import java.time.LocalTime;

@Getter
@Setter

public class GetLessonSchedulesByProgramResponse
{
    private Long id;

    private String programName;

    private String teacherName;

    private DayOfWeek dayOfWeek;

    private LocalTime startTime;

    private LocalTime endTime;

    private Boolean active;
}

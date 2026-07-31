package com.priceacademy.backend.lessonschedule.dto.response;

import lombok.Getter;
import lombok.Setter;

import java.time.DayOfWeek;
import java.time.LocalTime;

@Getter
@Setter
public class GetLessonScheduleByIdResponse
{
    private Long id;

    private Long programId;
    private String programName;

    private Long teacherId;
    private String teacherName;

    private DayOfWeek dayOfWeek;

    private LocalTime startTime;

    private LocalTime endTime;

    private Integer maxStudentCount;

    private Boolean active;
}

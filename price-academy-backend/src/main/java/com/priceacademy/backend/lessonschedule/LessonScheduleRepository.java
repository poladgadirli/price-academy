package com.priceacademy.backend.lessonschedule;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.DayOfWeek;
import java.time.LocalTime;

public interface LessonScheduleRepository extends JpaRepository<LessonSchedule,Long>
{
    Page<LessonSchedule> findAllByActiveTrue(Pageable pageable);

    Page<LessonSchedule> findAllByProgramId(Long programId, Pageable pageable);

    Page<LessonSchedule> findAllByTeacherId(Long teacherId, Pageable pageable);

    Page<LessonSchedule> findAllByProgramIdAndActiveTrue(Long programId, Pageable pageable);

    Page<LessonSchedule> findAllByTeacherIdAndActiveTrue(Long teacherId, Pageable pageable);
    boolean existsByTeacherIdAndDayOfWeekAndStartTimeAndEndTime(
            Long teacherId,
            DayOfWeek dayOfWeek,
            LocalTime startTime,
            LocalTime endTime
    );
    boolean existsByTeacherIdAndDayOfWeekAndStartTimeAndEndTimeAndIdNot(
            Long teacherId,
            DayOfWeek dayOfWeek,
            LocalTime startTime,
            LocalTime endTime,
            Long id
    );
    boolean existsByTeacherIdAndDayOfWeekAndStartTimeLessThanAndEndTimeGreaterThan(
            Long teacherId,
            DayOfWeek dayOfWeek,
            LocalTime endTime,
            LocalTime startTime);
    boolean existsByTeacherIdAndDayOfWeekAndStartTimeLessThanAndEndTimeGreaterThanAndIdNot(
            Long teacherId,
            DayOfWeek dayOfWeek,
            LocalTime endTime,
            LocalTime startTime,
            Long id);
}

package com.priceacademy.backend.lessonschedule;

import com.priceacademy.backend.lessonschedule.dto.request.CreateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.request.UpdateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonScheduleByIdResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetAllLessonSchedulesResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonSchedulesByProgramResponse;
import org.springframework.stereotype.Component;

@Component
public class LessonScheduleMapper {

    public LessonSchedule toEntity(CreateLessonScheduleRequest request) {

        LessonSchedule lessonSchedule = new LessonSchedule();

        lessonSchedule.setDayOfWeek(request.getDayOfWeek());
        lessonSchedule.setStartTime(request.getStartTime());
        lessonSchedule.setEndTime(request.getEndTime());
        lessonSchedule.setMaxStudentCount(request.getMaxStudentCount());

        if (request.getActive() != null) {
            lessonSchedule.setActive(request.getActive());
        }

        return lessonSchedule;
    }

    public void updateEntity(LessonSchedule lessonSchedule,
                             UpdateLessonScheduleRequest request) {

        if (request.getDayOfWeek() != null) {
            lessonSchedule.setDayOfWeek(request.getDayOfWeek());
        }

        if (request.getStartTime() != null) {
            lessonSchedule.setStartTime(request.getStartTime());
        }

        if (request.getEndTime() != null) {
            lessonSchedule.setEndTime(request.getEndTime());
        }

        if (request.getMaxStudentCount() != null) {
            lessonSchedule.setMaxStudentCount(request.getMaxStudentCount());
        }

        if (request.getActive() != null) {
            lessonSchedule.setActive(request.getActive());
        }
    }

    public GetLessonScheduleByIdResponse toGetByIdResponse(LessonSchedule lessonSchedule) {

        GetLessonScheduleByIdResponse response = new GetLessonScheduleByIdResponse();

        response.setId(lessonSchedule.getId());

        response.setProgramId(lessonSchedule.getProgram().getId());
        response.setProgramName(lessonSchedule.getProgram().getName());

        response.setTeacherId(lessonSchedule.getTeacher().getId());
        response.setTeacherName(lessonSchedule.getTeacher().getFullName());

        response.setDayOfWeek(lessonSchedule.getDayOfWeek());
        response.setStartTime(lessonSchedule.getStartTime());
        response.setEndTime(lessonSchedule.getEndTime());
        response.setMaxStudentCount(lessonSchedule.getMaxStudentCount());
        response.setActive(lessonSchedule.getActive());

        return response;
    }

    public GetAllLessonSchedulesResponse toGetAllResponse(LessonSchedule lessonSchedule) {

        GetAllLessonSchedulesResponse response = new GetAllLessonSchedulesResponse();

        response.setId(lessonSchedule.getId());
        response.setProgramName(lessonSchedule.getProgram().getName());
        response.setDayOfWeek(lessonSchedule.getDayOfWeek());
        response.setStartTime(lessonSchedule.getStartTime());
        response.setEndTime(lessonSchedule.getEndTime());
        response.setActive(lessonSchedule.getActive());

        return response;
    }

    public GetLessonSchedulesByProgramResponse toGetByProgramResponse(LessonSchedule lessonSchedule) {

        GetLessonSchedulesByProgramResponse response = new GetLessonSchedulesByProgramResponse();

        response.setId(lessonSchedule.getId());
        response.setTeacherName(lessonSchedule.getTeacher().getFullName());
        response.setDayOfWeek(lessonSchedule.getDayOfWeek());
        response.setStartTime(lessonSchedule.getStartTime());
        response.setEndTime(lessonSchedule.getEndTime());

        return response;
    }
}
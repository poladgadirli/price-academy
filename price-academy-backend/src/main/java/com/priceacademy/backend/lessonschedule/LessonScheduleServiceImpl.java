package com.priceacademy.backend.lessonschedule;
import com.priceacademy.backend.lessonschedule.LessonSchedule;
import com.priceacademy.backend.lessonschedule.dto.request.CreateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.request.UpdateLessonScheduleRequest;
import com.priceacademy.backend.lessonschedule.dto.response.GetAllLessonSchedulesResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonScheduleByIdResponse;
import com.priceacademy.backend.lessonschedule.dto.response.GetLessonSchedulesByProgramResponse;
import com.priceacademy.backend.lessonschedule.LessonScheduleMapper;
import com.priceacademy.backend.lessonschedule.LessonScheduleRepository;
import com.priceacademy.backend.program.Program;
import com.priceacademy.backend.program.ProgramRepository;
import com.priceacademy.backend.teacher.Teacher;
import com.priceacademy.backend.teacher.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LessonScheduleServiceImpl implements LessonScheduleService {

    private final LessonScheduleRepository lessonScheduleRepository;
    private final LessonScheduleMapper lessonScheduleMapper;
    private final ProgramRepository programRepository;
    private final TeacherRepository teacherRepository;

    @Override
    public void create(CreateLessonScheduleRequest request) {

        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        Teacher teacher = teacherRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        boolean exists = lessonScheduleRepository
                .existsByTeacherIdAndDayOfWeekAndStartTimeLessThanAndEndTimeGreaterThan(
                        teacher.getId(),
                        request.getDayOfWeek(),
                        request.getEndTime(),
                        request.getStartTime());

        if (exists) {
            throw new RuntimeException("Teacher already has a lesson during this time");
        }

        LessonSchedule lessonSchedule = lessonScheduleMapper.toEntity(request);

        lessonSchedule.setProgram(program);
        lessonSchedule.setTeacher(teacher);

        lessonScheduleRepository.save(lessonSchedule);
    }

    @Override
    public void update(Long id, UpdateLessonScheduleRequest request) {

        LessonSchedule lessonSchedule = lessonScheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson schedule not found"));

        lessonScheduleMapper.updateEntity(lessonSchedule, request);

        if (request.getProgramId() != null) {

            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            lessonSchedule.setProgram(program);
        }

        if (request.getTeacherId() != null) {

            Teacher teacher = teacherRepository.findById(request.getTeacherId())
                    .orElseThrow(() -> new RuntimeException("Teacher not found"));

            lessonSchedule.setTeacher(teacher);
        }

        boolean exists = lessonScheduleRepository
                .existsByTeacherIdAndDayOfWeekAndStartTimeLessThanAndEndTimeGreaterThanAndIdNot(
                        lessonSchedule.getTeacher().getId(),
                        lessonSchedule.getDayOfWeek(),
                        lessonSchedule.getEndTime(),
                        lessonSchedule.getStartTime(),
                        lessonSchedule.getId());

        if (exists) {
            throw new RuntimeException("Teacher already has a lesson during this time");
        }

        lessonScheduleRepository.save(lessonSchedule);
    }

    @Override
    public void delete(Long id) {

        LessonSchedule lessonSchedule = lessonScheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson schedule not found"));

        lessonScheduleRepository.delete(lessonSchedule);
    }

    @Override
    public GetLessonScheduleByIdResponse getById(Long id) {

        LessonSchedule lessonSchedule = lessonScheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson schedule not found"));

        return lessonScheduleMapper.toGetByIdResponse(lessonSchedule);
    }

    @Override
    public Page<GetAllLessonSchedulesResponse> getAll(Pageable pageable) {

        return lessonScheduleRepository.findAll(pageable)
                .map(lessonScheduleMapper::toGetAllResponse);
    }

    @Override
    public Page<GetAllLessonSchedulesResponse> getAllActive(Pageable pageable) {

        return lessonScheduleRepository.findAllByActiveTrue(pageable)
                .map(lessonScheduleMapper::toGetAllResponse);
    }

    @Override
    public Page<GetLessonSchedulesByProgramResponse> getByProgram(Long programId,
                                                                 Pageable pageable) {

        return lessonScheduleRepository.findAllByProgramId(programId, pageable)
                .map(lessonScheduleMapper::toGetByProgramResponse);
    }

    @Override
    public Page<GetAllLessonSchedulesResponse> getByTeacher(Long teacherId,
                                                            Pageable pageable) {

        return lessonScheduleRepository.findAllByTeacherId(teacherId, pageable)
                .map(lessonScheduleMapper::toGetAllResponse);
    }
}
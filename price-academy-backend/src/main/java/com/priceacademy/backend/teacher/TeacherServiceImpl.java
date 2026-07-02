package com.priceacademy.backend.teacher;

import com.priceacademy.backend.teacher.dto.request.CreateTeacherRequest;
import com.priceacademy.backend.teacher.dto.request.UpdateTeacherRequest;
import com.priceacademy.backend.teacher.dto.response.TeacherCardResponse;
import com.priceacademy.backend.teacher.dto.response.TeacherDetailResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TeacherServiceImpl implements TeacherService {

    private final TeacherRepository teacherRepository;
    private final TeacherMapper teacherMapper;

    @Override
    public Page<TeacherCardResponse> getAll(Pageable pageable) {
        return teacherRepository.findAll(pageable)
                .map(teacherMapper::toCardResponse);
    }

    @Override
    public TeacherDetailResponse getById(Long id) {
        Teacher teacher = teacherRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        return teacherMapper.toDetailResponse(teacher);
    }

    @Override
    public void create(CreateTeacherRequest request) {
        if (teacherRepository.existsByDisplayOrder(request.getDisplayOrder())) {
            throw new RuntimeException("Display order already exists");
        }

        Teacher teacher = teacherMapper.toEntity(request);

        teacherRepository.save(teacher);
    }

    @Override
    public void update(Long id, UpdateTeacherRequest request) {
        Teacher teacher = teacherRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        if (request.getDisplayOrder() != null
                && teacherRepository.existsByDisplayOrderAndIdNot(request.getDisplayOrder(), id)) {
            throw new RuntimeException("Display order already exists");
        }

        teacherMapper.updateEntity(teacher, request);

        teacherRepository.save(teacher);
    }

    @Override
    public void delete(Long id) {
        if (!teacherRepository.existsById(id)) {
            throw new RuntimeException("Teacher not found");
        }

        teacherRepository.deleteById(id);
    }
}
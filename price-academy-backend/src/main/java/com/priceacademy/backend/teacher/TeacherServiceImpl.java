package com.priceacademy.backend.teacher;

import com.priceacademy.backend.teacher.dto.request.CreateTeacherRequest;
import com.priceacademy.backend.teacher.dto.request.UpdateTeacherRequest;
import com.priceacademy.backend.teacher.dto.response.TeacherCardResponse;
import com.priceacademy.backend.teacher.dto.response.TeacherDetailResponse;
import com.priceacademy.backend.storage.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import jakarta.transaction.Transactional;

@Service
@RequiredArgsConstructor
public class TeacherServiceImpl implements TeacherService {

    private final TeacherRepository teacherRepository;
    private final TeacherMapper teacherMapper;
    private final FileStorageService fileStorageService;

    @Override
    public Page<TeacherCardResponse> getAll(Pageable pageable) {
        return teacherRepository.findAll(pageable)
                .map(teacherMapper::toCardResponse);
    }

    @Override
    public TeacherDetailResponse getById(Long id) {
        Teacher teacher = teacherRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Müəllim tapılmadı."));

        return teacherMapper.toDetailResponse(teacher);
    }

    @Override
    @Transactional
    public void create(CreateTeacherRequest request) {
        teacherRepository.shiftDownFrom(request.getDisplayOrder());

        Teacher teacher = teacherMapper.toEntity(request);

        teacherRepository.save(teacher);
    }

    @Override
    @Transactional
    public void update(Long id, UpdateTeacherRequest request) {
        Teacher teacher = teacherRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Müəllim tapılmadı."));
        String previousImageUrl = teacher.getImageUrl();

        if (request.getDisplayOrder() != null) {
            Integer oldOrder = teacher.getDisplayOrder();
            Integer newOrder = request.getDisplayOrder();

            if (!oldOrder.equals(newOrder)) {
                if (newOrder < oldOrder) {
                    teacherRepository.shiftDownBetween(newOrder, oldOrder, teacher.getId());
                } else {
                    teacherRepository.shiftUpBetween(oldOrder, newOrder, teacher.getId());
                }

                teacher.setDisplayOrder(newOrder);
            }
        }

        teacherMapper.updateEntity(teacher, request);

        teacherRepository.save(teacher);

        if (request.getImageUrl() != null && !request.getImageUrl().equals(previousImageUrl)) {
            fileStorageService.deleteTeacherImage(previousImageUrl);
        }
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Teacher teacher = teacherRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Müəllim tapılmadı."));

        Integer deletedOrder = teacher.getDisplayOrder();
        String imageUrl = teacher.getImageUrl();

        teacherRepository.delete(teacher);
        teacherRepository.flush();
        teacherRepository.closeDisplayOrderGap(deletedOrder);
        fileStorageService.deleteTeacherImage(imageUrl);
    }
}

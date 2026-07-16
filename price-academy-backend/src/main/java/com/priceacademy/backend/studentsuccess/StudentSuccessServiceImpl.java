package com.priceacademy.backend.studentsuccess;

import com.priceacademy.backend.storage.FileStorageService;
import com.priceacademy.backend.studentsuccess.dto.request.CreateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.request.UpdateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessCardResponse;
import com.priceacademy.backend.studentsuccess.dto.response.StudentSuccessDetailResponse;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentSuccessServiceImpl implements StudentSuccessService {

    private final StudentSuccessRepository repository;
    private final StudentSuccessMapper mapper;
    private final FileStorageService fileStorageService;

    @Override
    @Transactional
    public void create(
            CreateStudentSuccessRequest request,
            MultipartFile studentImage,
            MultipartFile achievementImage
    ) {
        int maxOrder = getMaxDisplayOrder();
        int requestedOrder = request.getDisplayOrder();
        int newOrder = requestedOrder > maxOrder ? maxOrder + 1 : requestedOrder;

        if (newOrder <= maxOrder) {
            repository.findAllByDisplayOrderGreaterThanEqualOrderByDisplayOrderDesc(newOrder)
                    .forEach(entity -> repository.updateDisplayOrder(
                            entity.getId(),
                            entity.getDisplayOrder() + 1
                    ));
        }

        StudentSuccess entity = mapper.toEntity(request);
        entity.setDisplayOrder(newOrder);
        uploadImages(entity, studentImage, achievementImage);
        repository.save(entity);
    }

    @Override
    @Transactional
    public void update(
            Long id,
            UpdateStudentSuccessRequest request,
            MultipartFile studentImage,
            MultipartFile achievementImage
    ) {
        StudentSuccess entity = findById(id);
        Integer oldOrder = entity.getDisplayOrder();

        if (request.getDisplayOrder() != null) {
            int newOrder = Math.min(request.getDisplayOrder(), getMaxDisplayOrder());
            if (newOrder != oldOrder) {
                moveToOrder(entity, oldOrder, newOrder);
                entity = findById(id);
            }
        }

        mapper.updateEntity(entity, request);
        uploadImages(entity, studentImage, achievementImage);
        repository.save(entity);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        StudentSuccess entity = findById(id);
        int deletedOrder = entity.getDisplayOrder();
        int maxOrder = getMaxDisplayOrder();

        repository.delete(entity);
        repository.flush();

        if (deletedOrder < maxOrder) {
            repository.findAllByDisplayOrderBetweenOrderByDisplayOrderAsc(deletedOrder + 1, maxOrder)
                    .forEach(item -> repository.updateDisplayOrder(
                            item.getId(),
                            item.getDisplayOrder() - 1
                    ));
        }
    }

    @Override
    public Page<StudentSuccessCardResponse> getAll(Pageable pageable) {
        return repository.findAllByOrderByDisplayOrderAsc(pageable)
                .map(mapper::toCardResponse);
    }

    @Override
    public StudentSuccessDetailResponse getById(Long id) {
        return mapper.toDetailResponse(findById(id));
    }

    private void moveToOrder(StudentSuccess entity, int oldOrder, int newOrder) {
        List<StudentSuccess> affected = newOrder < oldOrder
                ? repository.findAllByDisplayOrderBetweenOrderByDisplayOrderAsc(newOrder, oldOrder - 1)
                : repository.findAllByDisplayOrderBetweenOrderByDisplayOrderAsc(oldOrder + 1, newOrder);

        repository.updateDisplayOrder(entity.getId(), -oldOrder);
        affected.forEach(item -> repository.updateDisplayOrder(item.getId(), -item.getDisplayOrder()));
        affected.forEach(item -> repository.updateDisplayOrder(
                item.getId(),
                newOrder < oldOrder ? item.getDisplayOrder() + 1 : item.getDisplayOrder() - 1
        ));
        repository.updateDisplayOrder(entity.getId(), newOrder);
    }

    private void uploadImages(
            StudentSuccess entity,
            MultipartFile studentImage,
            MultipartFile achievementImage
    ) {
        if (studentImage != null && !studentImage.isEmpty()) {
            entity.setStudentImageUrl(fileStorageService.uploadStudentSuccessStudentImage(studentImage));
        }
        if (achievementImage != null && !achievementImage.isEmpty()) {
            entity.setAchievementImageUrl(fileStorageService.uploadStudentSuccessAchievementImage(achievementImage));
        }
    }

    private int getMaxDisplayOrder() {
        return repository.findTopByOrderByDisplayOrderDesc()
                .map(StudentSuccess::getDisplayOrder)
                .orElse(0);
    }

    private StudentSuccess findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student success not found."
                ));
    }
}

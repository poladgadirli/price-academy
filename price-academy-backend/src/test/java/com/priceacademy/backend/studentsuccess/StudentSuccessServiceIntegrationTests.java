package com.priceacademy.backend.studentsuccess;

import com.priceacademy.backend.studentsuccess.dto.request.CreateStudentSuccessRequest;
import com.priceacademy.backend.studentsuccess.dto.request.UpdateStudentSuccessRequest;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.Sort;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class StudentSuccessServiceIntegrationTests {

    @Autowired
    private StudentSuccessService service;

    @Autowired
    private StudentSuccessRepository repository;

    @BeforeEach
    void clearStudentSuccesses() {
        repository.deleteAll();
        repository.flush();
    }

    @Test
    void createShiftsExistingItemsDownWithoutBreakingUniqueOrder() {
        seed("First", "Second", "Third");

        CreateStudentSuccessRequest request = new CreateStudentSuccessRequest();
        request.setStudentName("Inserted");
        request.setTitle("Inserted title");
        request.setDisplayOrder(2);

        service.create(request, null, null);

        assertOrder("First", "Inserted", "Second", "Third");
    }

    @Test
    void updateMovesItemUpAndShiftsIntermediateItemsDown() {
        List<StudentSuccess> entities = seed("First", "Second", "Third", "Fourth");
        UpdateStudentSuccessRequest request = new UpdateStudentSuccessRequest();
        request.setDisplayOrder(2);

        service.update(entities.get(3).getId(), request, null, null);

        assertOrder("First", "Fourth", "Second", "Third");
    }

    @Test
    void updateMovesItemDownAndShiftsIntermediateItemsUp() {
        List<StudentSuccess> entities = seed("First", "Second", "Third", "Fourth");
        UpdateStudentSuccessRequest request = new UpdateStudentSuccessRequest();
        request.setDisplayOrder(4);

        service.update(entities.get(1).getId(), request, null, null);

        assertOrder("First", "Third", "Fourth", "Second");
    }

    @Test
    void deleteClosesDisplayOrderGap() {
        List<StudentSuccess> entities = seed("First", "Second", "Third", "Fourth");

        service.delete(entities.get(1).getId());

        assertOrder("First", "Third", "Fourth");
    }

    @Test
    void mapperDoesNotChangeDisplayOrderDuringRegularUpdate() {
        StudentSuccess entity = seed("First").getFirst();
        UpdateStudentSuccessRequest request = new UpdateStudentSuccessRequest();
        request.setStudentName("Updated");
        request.setDisplayOrder(9);

        new StudentSuccessMapper().updateEntity(entity, request);

        assertThat(entity.getStudentName()).isEqualTo("Updated");
        assertThat(entity.getDisplayOrder()).isEqualTo(1);
    }

    private List<StudentSuccess> seed(String... names) {
        for (int index = 0; index < names.length; index++) {
            StudentSuccess entity = new StudentSuccess();
            entity.setStudentName(names[index]);
            entity.setTitle(names[index] + " title");
            entity.setDisplayOrder(index + 1);
            repository.save(entity);
        }
        repository.flush();
        return orderedEntities();
    }

    private void assertOrder(String... expectedNames) {
        List<StudentSuccess> entities = orderedEntities();
        assertThat(entities)
                .extracting(StudentSuccess::getStudentName)
                .containsExactly(expectedNames);
        assertThat(entities)
                .extracting(StudentSuccess::getDisplayOrder)
                .containsExactly(java.util.stream.IntStream.rangeClosed(1, expectedNames.length).boxed().toArray(Integer[]::new));
    }

    private List<StudentSuccess> orderedEntities() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "displayOrder"));
    }
}

package com.priceacademy.backend.studentsuccess;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentSuccessRepository extends JpaRepository<StudentSuccess, Long> {

    Page<StudentSuccess> findAllByOrderByDisplayOrderAsc(Pageable pageable);

    List<StudentSuccess> findAllByDisplayOrderGreaterThanEqualOrderByDisplayOrderDesc(Integer displayOrder);

    List<StudentSuccess> findAllByDisplayOrderBetweenOrderByDisplayOrderAsc(Integer start, Integer end);

    List<StudentSuccess> findAllByDisplayOrderBetweenOrderByDisplayOrderDesc(Integer start, Integer end);

    Optional<StudentSuccess> findTopByOrderByDisplayOrderDesc();
}

package com.priceacademy.backend.studentsuccess;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface StudentSuccessRepository extends JpaRepository<StudentSuccess, Long> {

    Page<StudentSuccess> findAllByOrderByDisplayOrderAsc(Pageable pageable);

    List<StudentSuccess> findAllByDisplayOrderGreaterThanEqualOrderByDisplayOrderDesc(Integer displayOrder);

    List<StudentSuccess> findAllByDisplayOrderBetweenOrderByDisplayOrderAsc(Integer start, Integer end);

    List<StudentSuccess> findAllByDisplayOrderBetweenOrderByDisplayOrderDesc(Integer start, Integer end);

    Optional<StudentSuccess> findTopByOrderByDisplayOrderDesc();

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("update StudentSuccess s set s.displayOrder = :displayOrder where s.id = :id")
    void updateDisplayOrder(@Param("id") Long id, @Param("displayOrder") Integer displayOrder);
}

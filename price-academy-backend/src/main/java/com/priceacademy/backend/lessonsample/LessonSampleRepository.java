package com.priceacademy.backend.lessonsample;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LessonSampleRepository extends JpaRepository<LessonSample, Long> {

    List<LessonSample> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    Page<LessonSample> findByProgramId(Long programId, Pageable pageable);

    Page<LessonSample> findByShowOnMainPage(Boolean showOnMainPage, Pageable pageable);

    List<LessonSample> findAllByOrderByDisplayOrderAsc();

    @Modifying
    @Query("""
            UPDATE LessonSample sample
            SET sample.displayOrder = sample.displayOrder + 1
            WHERE sample.displayOrder >= :displayOrder
            """)
    void incrementDisplayOrdersFrom(@Param("displayOrder") Integer displayOrder);

    @Modifying
    @Query("""
            UPDATE LessonSample sample
            SET sample.displayOrder = sample.displayOrder + 1
            WHERE sample.displayOrder >= :newOrder
              AND sample.displayOrder < :oldOrder
              AND sample.id <> :excludedId
            """)
    void incrementDisplayOrdersBetween(
            @Param("newOrder") Integer newOrder,
            @Param("oldOrder") Integer oldOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE LessonSample sample
            SET sample.displayOrder = sample.displayOrder - 1
            WHERE sample.displayOrder > :oldOrder
              AND sample.displayOrder <= :newOrder
              AND sample.id <> :excludedId
            """)
    void decrementDisplayOrdersBetween(
            @Param("oldOrder") Integer oldOrder,
            @Param("newOrder") Integer newOrder,
            @Param("excludedId") Long excludedId
    );
}

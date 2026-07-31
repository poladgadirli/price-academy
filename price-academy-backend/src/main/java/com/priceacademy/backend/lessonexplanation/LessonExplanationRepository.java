package com.priceacademy.backend.lessonexplanation;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LessonExplanationRepository extends JpaRepository<LessonExplanation, Long> {

    List<LessonExplanation> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    Page<LessonExplanation> findByProgramId(Long programId, Pageable pageable);

    Page<LessonExplanation> findByShowOnMainPage(Boolean showOnMainPage, Pageable pageable);

    List<LessonExplanation> findAllByOrderByDisplayOrderAsc();

    @Modifying
    @Query("""
            UPDATE LessonExplanation explanation
            SET explanation.displayOrder = explanation.displayOrder + 1
            WHERE explanation.displayOrder >= :displayOrder
            """)
    void incrementDisplayOrdersFrom(@Param("displayOrder") Integer displayOrder);

    @Modifying
    @Query("""
            UPDATE LessonExplanation explanation
            SET explanation.displayOrder = explanation.displayOrder + 1
            WHERE explanation.displayOrder >= :newOrder
              AND explanation.displayOrder < :oldOrder
              AND explanation.id <> :excludedId
            """)
    void incrementDisplayOrdersBetween(
            @Param("newOrder") Integer newOrder,
            @Param("oldOrder") Integer oldOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE LessonExplanation explanation
            SET explanation.displayOrder = explanation.displayOrder - 1
            WHERE explanation.displayOrder > :oldOrder
              AND explanation.displayOrder <= :newOrder
              AND explanation.id <> :excludedId
            """)
    void decrementDisplayOrdersBetween(
            @Param("oldOrder") Integer oldOrder,
            @Param("newOrder") Integer newOrder,
            @Param("excludedId") Long excludedId
    );
}

package com.priceacademy.backend.quiz;

import com.priceacademy.backend.quiz.Quiz;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface QuizRepository extends JpaRepository<Quiz, Long> {

    Optional<Quiz> findByProgramIdAndTitle(Long programId, String title);

    boolean existsByProgramIdAndTitle(Long programId, String title);

    Page<Quiz> findAllByActiveTrue(Pageable pageable);

    Page<Quiz> findAllByShowOnMainPageTrue(Pageable pageable);

    Page<Quiz> findAllByProgramId(Long programId, Pageable pageable);

    Page<Quiz> findAllByProgramIdAndActiveTrue(Long programId, Pageable pageable);

    boolean existsByProgramIdAndTitleAndIdNot(Long programId, String title, Long id);

    @Modifying
    @Query("""
            UPDATE Quiz quiz
            SET quiz.displayOrder = quiz.displayOrder + 1
            WHERE quiz.displayOrder >= :displayOrder
            """)
    void incrementDisplayOrdersFrom(@Param("displayOrder") Integer displayOrder);

    @Modifying
    @Query("""
            UPDATE Quiz quiz
            SET quiz.displayOrder = quiz.displayOrder + 1
            WHERE quiz.displayOrder >= :newOrder
              AND quiz.displayOrder < :oldOrder
              AND quiz.id <> :excludedId
            """)
    void incrementDisplayOrdersBetween(
            @Param("newOrder") Integer newOrder,
            @Param("oldOrder") Integer oldOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE Quiz quiz
            SET quiz.displayOrder = quiz.displayOrder - 1
            WHERE quiz.displayOrder > :oldOrder
              AND quiz.displayOrder <= :newOrder
              AND quiz.id <> :excludedId
            """)
    void decrementDisplayOrdersBetween(
            @Param("oldOrder") Integer oldOrder,
            @Param("newOrder") Integer newOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE Quiz quiz
            SET quiz.displayOrder = quiz.displayOrder - 1
            WHERE quiz.displayOrder > :deletedOrder
            """)
    void decrementDisplayOrdersAfter(@Param("deletedOrder") Integer deletedOrder);
}

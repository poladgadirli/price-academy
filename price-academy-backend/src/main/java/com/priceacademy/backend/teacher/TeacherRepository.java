package com.priceacademy.backend.teacher;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {

    @Modifying
    @Query("""
            UPDATE Teacher t
            SET t.displayOrder = t.displayOrder + 1
            WHERE t.displayOrder >= :displayOrder
            """)
    void shiftDownFrom(Integer displayOrder);

    @Modifying
    @Query("""
            UPDATE Teacher t
            SET t.displayOrder = t.displayOrder + 1
            WHERE t.displayOrder >= :newOrder
              AND t.displayOrder < :oldOrder
            """)
    void shiftDownBetween(Integer newOrder, Integer oldOrder);

    @Modifying
    @Query("""
            UPDATE Teacher t
            SET t.displayOrder = t.displayOrder - 1
            WHERE t.displayOrder <= :newOrder
              AND t.displayOrder > :oldOrder
            """)
    void shiftUpBetween(Integer oldOrder, Integer newOrder);
}
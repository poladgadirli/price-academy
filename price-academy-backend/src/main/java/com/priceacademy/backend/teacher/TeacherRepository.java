package com.priceacademy.backend.teacher;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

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
              AND t.id <> :excludedId
            """)
    void shiftDownBetween(
            @Param("newOrder") Integer newOrder,
            @Param("oldOrder") Integer oldOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE Teacher t
            SET t.displayOrder = t.displayOrder - 1
            WHERE t.displayOrder <= :newOrder
              AND t.displayOrder > :oldOrder
              AND t.id <> :excludedId
            """)
    void shiftUpBetween(
            @Param("oldOrder") Integer oldOrder,
            @Param("newOrder") Integer newOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE Teacher t
            SET t.displayOrder = t.displayOrder - 1
            WHERE t.displayOrder > :deletedOrder
            """)
    void closeDisplayOrderGap(@Param("deletedOrder") Integer deletedOrder);
}

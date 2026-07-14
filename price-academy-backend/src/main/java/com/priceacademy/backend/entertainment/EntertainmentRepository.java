package com.priceacademy.backend.entertainment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface EntertainmentRepository extends JpaRepository<Entertainment, Long> {

    List<Entertainment> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    Page<Entertainment> findByProgramId(Long programId, Pageable pageable);

    List<Entertainment> findByShowOnMainPageTrueOrderByDisplayOrderAsc();

    List<Entertainment> findAllByOrderByDisplayOrderAsc();

    @Modifying
    @Query("""
            UPDATE Entertainment entertainment
            SET entertainment.displayOrder = entertainment.displayOrder + 1
            WHERE entertainment.displayOrder >= :displayOrder
            """)
    void incrementDisplayOrdersFrom(@Param("displayOrder") Integer displayOrder);

    @Modifying
    @Query("""
            UPDATE Entertainment entertainment
            SET entertainment.displayOrder = entertainment.displayOrder + 1
            WHERE entertainment.displayOrder >= :newOrder
              AND entertainment.displayOrder < :oldOrder
              AND entertainment.id <> :excludedId
            """)
    void incrementDisplayOrdersBetween(
            @Param("newOrder") Integer newOrder,
            @Param("oldOrder") Integer oldOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE Entertainment entertainment
            SET entertainment.displayOrder = entertainment.displayOrder - 1
            WHERE entertainment.displayOrder > :oldOrder
              AND entertainment.displayOrder <= :newOrder
              AND entertainment.id <> :excludedId
            """)
    void decrementDisplayOrdersBetween(
            @Param("oldOrder") Integer oldOrder,
            @Param("newOrder") Integer newOrder,
            @Param("excludedId") Long excludedId
    );

    @Modifying
    @Query("""
            UPDATE Entertainment entertainment
            SET entertainment.displayOrder = entertainment.displayOrder - 1
            WHERE entertainment.displayOrder > :deletedOrder
            """)
    void decrementDisplayOrdersAfter(@Param("deletedOrder") Integer deletedOrder);
}

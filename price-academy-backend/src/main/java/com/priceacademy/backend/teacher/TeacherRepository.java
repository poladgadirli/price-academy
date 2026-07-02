package com.priceacademy.backend.teacher;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {

    boolean existsByDisplayOrder(Integer displayOrder);

    boolean existsByDisplayOrderAndIdNot(Integer displayOrder, Long id);
}
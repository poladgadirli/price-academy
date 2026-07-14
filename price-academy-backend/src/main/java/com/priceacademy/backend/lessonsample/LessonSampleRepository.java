package com.priceacademy.backend.lessonsample;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface LessonSampleRepository extends JpaRepository<LessonSample, Long> {

    List<LessonSample> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    Page<LessonSample> findByProgramId(Long programId, Pageable pageable);

    List<LessonSample> findByShowOnMainPageTrueOrderByDisplayOrderAsc();

    List<LessonSample> findAllByOrderByDisplayOrderAsc();
}

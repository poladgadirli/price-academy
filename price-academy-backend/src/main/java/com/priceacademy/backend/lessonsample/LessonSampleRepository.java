package com.priceacademy.backend.lessonsample;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonSampleRepository extends JpaRepository<LessonSample, Long> {

    List<LessonSample> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    List<LessonSample> findByShowOnMainPageTrueOrderByDisplayOrderAsc();

    List<LessonSample> findAllByOrderByDisplayOrderAsc();
}
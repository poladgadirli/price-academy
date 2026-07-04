package com.priceacademy.backend.lessonexplanation;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonExplanationRepository extends JpaRepository<LessonExplanation, Long> {

    List<LessonExplanation> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    List<LessonExplanation> findByShowOnMainPageTrueOrderByDisplayOrderAsc();

    List<LessonExplanation> findAllByOrderByDisplayOrderAsc();
}
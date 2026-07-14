package com.priceacademy.backend.lessonexplanation;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface LessonExplanationRepository extends JpaRepository<LessonExplanation, Long> {

    List<LessonExplanation> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    Page<LessonExplanation> findByProgramId(Long programId, Pageable pageable);

    List<LessonExplanation> findByShowOnMainPageTrueOrderByDisplayOrderAsc();

    List<LessonExplanation> findAllByOrderByDisplayOrderAsc();
}

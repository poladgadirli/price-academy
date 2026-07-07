package com.priceacademy.backend.quiz;

import com.priceacademy.backend.quiz.Quiz;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface QuizRepository extends JpaRepository<Quiz, Long> {

    Optional<Quiz> findByProgramIdAndTitle(Long programId, String title);

    boolean existsByProgramIdAndTitle(Long programId, String title);

    Page<Quiz> findAllByActiveTrue(Pageable pageable);

    Page<Quiz> findAllByProgramId(Long programId, Pageable pageable);

    Page<Quiz> findAllByProgramIdAndActiveTrue(Long programId, Pageable pageable);
    boolean existsByProgramIdAndTitleAndIdNot(Long programId, String title, Long id);
}
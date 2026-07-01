package com.priceacademy.backend.program.repository;
import com.priceacademy.backend.program.Program;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProgramRepository extends JpaRepository<Program, Long> {

    Optional<Program> findByName(String name);

    boolean existsByName(String name);

    Page<Program> findAllByActiveTrue(Pageable pageable);
}
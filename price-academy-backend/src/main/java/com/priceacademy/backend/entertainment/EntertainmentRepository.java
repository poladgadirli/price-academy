package com.priceacademy.backend.entertainment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EntertainmentRepository extends JpaRepository<Entertainment, Long> {

    List<Entertainment> findByProgramIdOrderByDisplayOrderAsc(Long programId);

    List<Entertainment> findByShowOnMainPageTrueOrderByDisplayOrderAsc();

    List<Entertainment> findAllByOrderByDisplayOrderAsc();
}
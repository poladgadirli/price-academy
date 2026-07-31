package com.priceacademy.backend.quiz;

import com.priceacademy.backend.quiz.dto.request.CreateQuizRequest;
import com.priceacademy.backend.quiz.dto.request.UpdateQuizRequest;
import com.priceacademy.backend.quiz.dto.response.GetAllQuizzesResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizByIdResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizzesByProgramIdResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface QuizService {

    void create(CreateQuizRequest request);

    void update(Long id, UpdateQuizRequest request);

    void delete(Long id);

    GetQuizByIdResponse getById(Long id);

    Page<GetAllQuizzesResponse> getAll(Long programId, Pageable pageable);

    Page<GetAllQuizzesResponse> getAllActive(Pageable pageable);

    Page<GetAllQuizzesResponse> getMainPage(Pageable pageable);

    Page<GetQuizzesByProgramIdResponse> getByProgramId(Long programId, Pageable pageable);
}


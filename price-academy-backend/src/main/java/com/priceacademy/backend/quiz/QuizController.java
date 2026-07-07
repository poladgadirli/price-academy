package com.priceacademy.backend.quiz;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.quiz.dto.request.CreateQuizRequest;
import com.priceacademy.backend.quiz.dto.request.UpdateQuizRequest;
import com.priceacademy.backend.quiz.dto.response.GetAllQuizzesResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizByIdResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizzesByProgramIdResponse;
import com.priceacademy.backend.quiz.QuizService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse create(@Valid @RequestBody CreateQuizRequest request) {

        quizService.create(request);

        return BaseResponse.success("Quiz created successfully.");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse update(@PathVariable Long id,
                               @Valid @RequestBody UpdateQuizRequest request) {

        quizService.update(id, request);

        return BaseResponse.success("Quiz updated successfully.");
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse delete(@PathVariable Long id) {

        quizService.delete(id);

        return BaseResponse.success("Quiz deleted successfully.");
    }

    @GetMapping("/{id}")
    public GetQuizByIdResponse getById(@PathVariable Long id) {

        return quizService.getById(id);
    }

    @GetMapping
    public Page<GetAllQuizzesResponse> getAll(Pageable pageable) {

        return quizService.getAll(pageable);
    }

    @GetMapping("/active")
    public Page<GetAllQuizzesResponse> getAllActive(Pageable pageable) {

        return quizService.getAllActive(pageable);
    }

    @GetMapping("/program/{programId}")
    public Page<GetQuizzesByProgramIdResponse> getByProgramId(
            @PathVariable Long programId,
            Pageable pageable) {

        return quizService.getByProgramId(programId, pageable);
    }
}

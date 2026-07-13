package com.priceacademy.backend.quiz;

import com.priceacademy.backend.program.Program;
import com.priceacademy.backend.program.ProgramRepository;
import com.priceacademy.backend.quiz.Quiz;
import com.priceacademy.backend.quiz.dto.request.CreateQuizRequest;
import com.priceacademy.backend.quiz.dto.request.UpdateQuizRequest;
import com.priceacademy.backend.quiz.dto.response.GetAllQuizzesResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizByIdResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizzesByProgramIdResponse;
import com.priceacademy.backend.quiz.QuizMapper;
import com.priceacademy.backend.quiz.QuizRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class QuizServiceImpl implements QuizService {

    private final QuizRepository quizRepository;
    private final QuizMapper quizMapper;
    private final ProgramRepository programRepository;

    @Override
    public void create(CreateQuizRequest request) {

        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        if (quizRepository.existsByProgramIdAndTitle(
                request.getProgramId(),
                request.getTitle())) {

            throw new RuntimeException("Quiz already exists in this program");
        }

        Quiz quiz = quizMapper.toEntity(request);

        quiz.setProgram(program);

        quizRepository.save(quiz);
    }

    @Override
    public void update(Long id, UpdateQuizRequest request) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));

        if (request.getProgramId() != null) {

            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            quiz.setProgram(program);
        }

        if (request.getTitle() != null
                && quizRepository.existsByProgramIdAndTitleAndIdNot(
                quiz.getProgram().getId(),
                request.getTitle(),
                id)) {

            throw new RuntimeException("Quiz already exists in this program");
        }

        quizMapper.updateEntity(quiz, request);

        quizRepository.save(quiz);
    }

    @Override
    public void delete(Long id) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));

        quizRepository.delete(quiz);
    }

    @Override
    public GetQuizByIdResponse getById(Long id) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));

        return quizMapper.toGetByIdResponse(quiz);
    }

    @Override
    public Page<GetAllQuizzesResponse> getAll(Pageable pageable) {

        return quizRepository.findAll(pageable)
                .map(quizMapper::toGetAllResponse);
    }

    @Override
    public Page<GetAllQuizzesResponse> getAllActive(Pageable pageable) {

        return quizRepository.findAllByActiveTrue(pageable)
                .map(quizMapper::toGetAllResponse);
    }

    @Override
    public Page<GetQuizzesByProgramIdResponse> getByProgramId(Long programId,
                                                              Pageable pageable) {

        return quizRepository.findAllByProgramId(programId, pageable)
                .map(quizMapper::toGetByProgramIdResponse);
    }
}
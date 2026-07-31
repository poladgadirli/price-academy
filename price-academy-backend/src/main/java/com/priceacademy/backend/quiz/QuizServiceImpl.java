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
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class QuizServiceImpl implements QuizService {

    private final QuizRepository quizRepository;
    private final QuizMapper quizMapper;
    private final ProgramRepository programRepository;

    @Override
    @Transactional
    public void create(CreateQuizRequest request) {

        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Xidmət tapılmadı."));

        if (quizRepository.existsByProgramIdAndTitle(
                request.getProgramId(),
                request.getTitle())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Bu xidmətdə eyni başlıqlı quiz artıq mövcuddur."
            );
        }

        validateDistinctOptions(request.getOptionA(), request.getOptionB(), request.getOptionC());
        quizRepository.incrementDisplayOrdersFrom(request.getDisplayOrder());

        Quiz quiz = quizMapper.toEntity(request);

        quiz.setProgram(program);
        quiz.setDisplayOrder(request.getDisplayOrder());

        quizRepository.save(quiz);
    }

    @Override
    @Transactional
    public void update(Long id, UpdateQuizRequest request) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz tapılmadı."));

        if (request.getProgramId() != null) {

            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Xidmət tapılmadı."));

            quiz.setProgram(program);
        }

        if (request.getTitle() != null
                && quizRepository.existsByProgramIdAndTitleAndIdNot(
                quiz.getProgram().getId(),
                request.getTitle(),
                id)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Bu xidmətdə eyni başlıqlı quiz artıq mövcuddur."
            );
        }

        validateDistinctOptions(request.getOptionA(), request.getOptionB(), request.getOptionC());
        shiftDisplayOrders(quiz.getDisplayOrder(), request.getDisplayOrder(), quiz.getId());

        quizMapper.updateEntity(quiz, request);

        quizRepository.save(quiz);
    }

    @Override
    @Transactional
    public void delete(Long id) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz tapılmadı."));

        Integer deletedOrder = quiz.getDisplayOrder();
        quizRepository.delete(quiz);
        quizRepository.flush();
        quizRepository.decrementDisplayOrdersAfter(deletedOrder);
    }

    @Override
    public GetQuizByIdResponse getById(Long id) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz tapılmadı."));

        return quizMapper.toGetByIdResponse(quiz);
    }

    @Override
    public Page<GetAllQuizzesResponse> getAll(Long programId, Pageable pageable) {

        Page<Quiz> quizzes = programId == null
                ? quizRepository.findAll(pageable)
                : quizRepository.findAllByProgramId(programId, pageable);

        return quizzes
                .map(quizMapper::toGetAllResponse);
    }

    @Override
    public Page<GetAllQuizzesResponse> getAllActive(Pageable pageable) {

        return quizRepository.findAllByActiveTrue(pageable)
                .map(quizMapper::toGetAllResponse);
    }

    @Override
    public Page<GetAllQuizzesResponse> getMainPage(Pageable pageable) {

        return quizRepository.findAllByShowOnMainPageTrue(pageable)
                .map(quizMapper::toGetAllResponse);
    }

    @Override
    public Page<GetQuizzesByProgramIdResponse> getByProgramId(Long programId,
                                                              Pageable pageable) {

        return quizRepository.findAllByProgramId(programId, pageable)
                .map(quizMapper::toGetByProgramIdResponse);
    }

    private void shiftDisplayOrders(Integer oldOrder, Integer newOrder, Long excludedId) {
        if (newOrder < oldOrder) {
            quizRepository.incrementDisplayOrdersBetween(newOrder, oldOrder, excludedId);
        } else if (newOrder > oldOrder) {
            quizRepository.decrementDisplayOrdersBetween(oldOrder, newOrder, excludedId);
        }
    }

    private void validateDistinctOptions(String optionA, String optionB, String optionC) {
        String normalizedA = optionA.trim().toLowerCase();
        String normalizedB = optionB.trim().toLowerCase();
        String normalizedC = optionC.trim().toLowerCase();

        if (normalizedA.equals(normalizedB)
                || normalizedA.equals(normalizedC)
                || normalizedB.equals(normalizedC)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Cavab variantları bir-birindən fərqli olmalıdır."
            );
        }
    }
}

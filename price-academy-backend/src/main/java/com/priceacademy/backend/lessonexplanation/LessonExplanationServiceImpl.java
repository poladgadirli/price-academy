package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.lessonexplanation.dto.request.CreateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.request.UpdateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.response.LessonExplanationResponse;
import com.priceacademy.backend.program.Program;
import com.priceacademy.backend.program.ProgramRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonExplanationServiceImpl implements LessonExplanationService {

    private final LessonExplanationRepository lessonExplanationRepository;
    private final ProgramRepository programRepository;
    private final LessonExplanationMapper lessonExplanationMapper;

    @Override
    public List<LessonExplanationResponse> getAll(Long programId) {
        List<LessonExplanation> lessonExplanations;

        if (programId != null) {
            lessonExplanations = lessonExplanationRepository.findByProgramIdOrderByDisplayOrderAsc(programId);
        } else {
            lessonExplanations = lessonExplanationRepository.findAllByOrderByDisplayOrderAsc();
        }

        return lessonExplanations.stream()
                .map(lessonExplanationMapper::toResponse)
                .toList();
    }

    @Override
    public List<LessonExplanationResponse> getMainPageExplanations() {
        return lessonExplanationRepository.findByShowOnMainPageTrueOrderByDisplayOrderAsc()
                .stream()
                .map(lessonExplanationMapper::toResponse)
                .toList();
    }

    @Override
    public LessonExplanationResponse getById(Long id) {
        LessonExplanation lessonExplanation = lessonExplanationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson explanation not found"));

        return lessonExplanationMapper.toResponse(lessonExplanation);
    }

    @Override
    public void create(CreateLessonExplanationRequest request) {
        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        LessonExplanation lessonExplanation = lessonExplanationMapper.toEntity(request);
        lessonExplanation.setProgram(program);

        lessonExplanationRepository.save(lessonExplanation);
    }

    @Override
    public void update(Long id, UpdateLessonExplanationRequest request) {
        LessonExplanation lessonExplanation = lessonExplanationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson explanation not found"));

        lessonExplanationMapper.updateEntity(lessonExplanation, request);

        if (request.getProgramId() != null) {
            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            lessonExplanation.setProgram(program);
        }

        lessonExplanationRepository.save(lessonExplanation);
    }

    @Override
    public void delete(Long id) {
        LessonExplanation lessonExplanation = lessonExplanationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson explanation not found"));

        lessonExplanationRepository.delete(lessonExplanation);
    }
}
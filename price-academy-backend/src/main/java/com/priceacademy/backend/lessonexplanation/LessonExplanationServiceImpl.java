package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.lessonexplanation.dto.request.CreateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.request.UpdateLessonExplanationRequest;
import com.priceacademy.backend.lessonexplanation.dto.response.LessonExplanationResponse;
import com.priceacademy.backend.program.Program;
import com.priceacademy.backend.program.ProgramRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonExplanationServiceImpl implements LessonExplanationService {

    private final LessonExplanationRepository lessonExplanationRepository;
    private final ProgramRepository programRepository;
    private final LessonExplanationMapper lessonExplanationMapper;

    @Override
    public Page<LessonExplanationResponse> getAll(Long programId, Pageable pageable) {
        Page<LessonExplanation> lessonExplanations;

        if (programId != null) {
            lessonExplanations = lessonExplanationRepository.findByProgramId(programId, pageable);
        } else {
            lessonExplanations = lessonExplanationRepository.findAll(pageable);
        }

        return lessonExplanations.map(lessonExplanationMapper::toResponse);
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
    @Transactional
    public void create(CreateLessonExplanationRequest request) {
        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        shiftDisplayOrders(null, request.getDisplayOrder(), null);

        LessonExplanation lessonExplanation = lessonExplanationMapper.toEntity(request);
        lessonExplanation.setDisplayOrder(request.getDisplayOrder());
        lessonExplanation.setProgram(program);

        lessonExplanationRepository.save(lessonExplanation);
    }

    @Override
    @Transactional
    public void update(Long id, UpdateLessonExplanationRequest request) {
        LessonExplanation lessonExplanation = lessonExplanationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson explanation not found"));

        if (request.getDisplayOrder() != null) {
            shiftDisplayOrders(
                    lessonExplanation.getDisplayOrder(),
                    request.getDisplayOrder(),
                    lessonExplanation.getId()
            );
        }

        lessonExplanationMapper.updateEntity(lessonExplanation, request);

        if (request.getProgramId() != null) {
            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            lessonExplanation.setProgram(program);
        }

        lessonExplanationRepository.save(lessonExplanation);
    }

    private void shiftDisplayOrders(Integer oldOrder, Integer newOrder, Long excludedId) {
        if (oldOrder == null) {
            lessonExplanationRepository.incrementDisplayOrdersFrom(newOrder);
        } else if (newOrder < oldOrder) {
            lessonExplanationRepository.incrementDisplayOrdersBetween(newOrder, oldOrder, excludedId);
        } else if (newOrder > oldOrder) {
            lessonExplanationRepository.decrementDisplayOrdersBetween(oldOrder, newOrder, excludedId);
        }
    }

    @Override
    public void delete(Long id) {
        LessonExplanation lessonExplanation = lessonExplanationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson explanation not found"));

        lessonExplanationRepository.delete(lessonExplanation);
    }
}

package com.priceacademy.backend.lessonsample;

import com.priceacademy.backend.lessonsample.dto.request.CreateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.request.UpdateLessonSampleRequest;
import com.priceacademy.backend.lessonsample.dto.response.LessonSampleResponse;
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
public class LessonSampleServiceImpl implements LessonSampleService {

    private final LessonSampleRepository lessonSampleRepository;
    private final ProgramRepository programRepository;
    private final LessonSampleMapper lessonSampleMapper;

    @Override
    public Page<LessonSampleResponse> getAll(Long programId, Pageable pageable) {
        Page<LessonSample> lessonSamples;

        if (programId != null) {
            lessonSamples = lessonSampleRepository.findByProgramId(programId, pageable);
        } else {
            lessonSamples = lessonSampleRepository.findAll(pageable);
        }

        return lessonSamples.map(lessonSampleMapper::toResponse);
    }

    @Override
    public List<LessonSampleResponse> getMainPageSamples() {
        return lessonSampleRepository.findTop4ByShowOnMainPageTrueOrderByDisplayOrderAsc()
                .stream()
                .map(lessonSampleMapper::toResponse)
                .toList();
    }

    @Override
    public LessonSampleResponse getById(Long id) {
        LessonSample lessonSample = lessonSampleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson sample not found"));

        return lessonSampleMapper.toResponse(lessonSample);
    }

    @Override
    @Transactional
    public void create(CreateLessonSampleRequest request) {
        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        shiftDisplayOrders(null, request.getDisplayOrder(), null);

        LessonSample lessonSample = lessonSampleMapper.toEntity(request);
        lessonSample.setDisplayOrder(request.getDisplayOrder());
        lessonSample.setProgram(program);

        lessonSampleRepository.save(lessonSample);
    }

    @Override
    @Transactional
    public void update(Long id, UpdateLessonSampleRequest request) {
        LessonSample lessonSample = lessonSampleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson sample not found"));

        if (request.getDisplayOrder() != null) {
            shiftDisplayOrders(lessonSample.getDisplayOrder(), request.getDisplayOrder(), lessonSample.getId());
        }

        lessonSampleMapper.updateEntity(lessonSample, request);

        if (request.getProgramId() != null) {
            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            lessonSample.setProgram(program);
        }

        lessonSampleRepository.save(lessonSample);
    }

    private void shiftDisplayOrders(Integer oldOrder, Integer newOrder, Long excludedId) {
        if (oldOrder == null) {
            lessonSampleRepository.incrementDisplayOrdersFrom(newOrder);
        } else if (newOrder < oldOrder) {
            lessonSampleRepository.incrementDisplayOrdersBetween(newOrder, oldOrder, excludedId);
        } else if (newOrder > oldOrder) {
            lessonSampleRepository.decrementDisplayOrdersBetween(oldOrder, newOrder, excludedId);
        }
    }

    @Override
    public void delete(Long id) {
        LessonSample lessonSample = lessonSampleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson sample not found"));

        lessonSampleRepository.delete(lessonSample);
    }
}

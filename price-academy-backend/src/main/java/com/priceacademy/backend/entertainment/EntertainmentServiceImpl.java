package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;
import com.priceacademy.backend.program.Program;
import com.priceacademy.backend.program.ProgramRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EntertainmentServiceImpl implements EntertainmentService {

    private final EntertainmentRepository entertainmentRepository;
    private final ProgramRepository programRepository;
    private final EntertainmentMapper entertainmentMapper;

    @Override
    public List<EntertainmentResponse> getAll(Long programId) {
        List<Entertainment> entertainments;

        if (programId != null) {
            entertainments = entertainmentRepository.findByProgramIdOrderByDisplayOrderAsc(programId);
        } else {
            entertainments = entertainmentRepository.findAllByOrderByDisplayOrderAsc();
        }

        return entertainments.stream()
                .map(entertainmentMapper::toResponse)
                .toList();
    }

    @Override
    public List<EntertainmentResponse> getMainPageEntertainments() {
        return entertainmentRepository.findByShowOnMainPageTrueOrderByDisplayOrderAsc()
                .stream()
                .map(entertainmentMapper::toResponse)
                .toList();
    }

    @Override
    public EntertainmentResponse getById(Long id) {
        Entertainment entertainment = entertainmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entertainment not found"));

        return entertainmentMapper.toResponse(entertainment);
    }

    @Override
    public void create(CreateEntertainmentRequest request) {
        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        Entertainment entertainment = entertainmentMapper.toEntity(request);
        entertainment.setProgram(program);

        entertainmentRepository.save(entertainment);
    }

    @Override
    public void update(Long id, UpdateEntertainmentRequest request) {
        Entertainment entertainment = entertainmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entertainment not found"));

        entertainmentMapper.updateEntity(entertainment, request);

        if (request.getProgramId() != null) {
            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            entertainment.setProgram(program);
        }

        entertainmentRepository.save(entertainment);
    }

    @Override
    public void delete(Long id) {
        Entertainment entertainment = entertainmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entertainment not found"));

        entertainmentRepository.delete(entertainment);
    }
}
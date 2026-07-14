package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;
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
public class EntertainmentServiceImpl implements EntertainmentService {

    private final EntertainmentRepository entertainmentRepository;
    private final ProgramRepository programRepository;
    private final EntertainmentMapper entertainmentMapper;

    @Override
    public Page<EntertainmentResponse> getAll(Long programId, Pageable pageable) {
        Page<Entertainment> entertainments;

        if (programId != null) {
            entertainments = entertainmentRepository.findByProgramId(programId, pageable);
        } else {
            entertainments = entertainmentRepository.findAll(pageable);
        }

        return entertainments.map(entertainmentMapper::toResponse);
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
    @Transactional
    public void create(CreateEntertainmentRequest request) {
        Program program = programRepository.findById(request.getProgramId())
                .orElseThrow(() -> new RuntimeException("Program not found"));

        shiftDisplayOrders(null, request.getDisplayOrder(), null);

        Entertainment entertainment = entertainmentMapper.toEntity(request);
        entertainment.setDisplayOrder(request.getDisplayOrder());
        entertainment.setProgram(program);

        entertainmentRepository.save(entertainment);
    }

    @Override
    @Transactional
    public void update(Long id, UpdateEntertainmentRequest request) {
        Entertainment entertainment = entertainmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entertainment not found"));

        if (request.getDisplayOrder() != null) {
            shiftDisplayOrders(entertainment.getDisplayOrder(), request.getDisplayOrder(), entertainment.getId());
        }

        entertainmentMapper.updateEntity(entertainment, request);

        if (request.getProgramId() != null) {
            Program program = programRepository.findById(request.getProgramId())
                    .orElseThrow(() -> new RuntimeException("Program not found"));

            entertainment.setProgram(program);
        }

        entertainmentRepository.save(entertainment);
    }

    private void shiftDisplayOrders(Integer oldOrder, Integer newOrder, Long excludedId) {
        if (oldOrder == null) {
            entertainmentRepository.incrementDisplayOrdersFrom(newOrder);
        } else if (newOrder < oldOrder) {
            entertainmentRepository.incrementDisplayOrdersBetween(newOrder, oldOrder, excludedId);
        } else if (newOrder > oldOrder) {
            entertainmentRepository.decrementDisplayOrdersBetween(oldOrder, newOrder, excludedId);
        }
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Entertainment entertainment = entertainmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entertainment not found"));

        Integer deletedOrder = entertainment.getDisplayOrder();
        entertainmentRepository.delete(entertainment);
        entertainmentRepository.flush();
        entertainmentRepository.decrementDisplayOrdersAfter(deletedOrder);
    }
}

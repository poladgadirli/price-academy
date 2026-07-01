package com.priceacademy.backend.program.service;

import com.priceacademy.backend.program.dto.request.CreateProgramRequest;
import com.priceacademy.backend.program.dto.request.UpdateProgramRequest;
import com.priceacademy.backend.program.dto.response.GetAllProgramsResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByIdResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByNameResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProgramService
{

    void create(CreateProgramRequest request);

    void update(Long id, UpdateProgramRequest request);

    void delete(Long id);

    GetProgramByIdResponse getById(Long id);

    GetProgramByNameResponse getByName(String name);

    Page<GetAllProgramsResponse> getAllPrograms(Pageable pageable);

    Page<GetAllProgramsResponse> getAllActivePrograms(Pageable pageable);
}

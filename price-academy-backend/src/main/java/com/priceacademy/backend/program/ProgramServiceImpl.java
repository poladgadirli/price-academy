package com.priceacademy.backend.program;

import com.priceacademy.backend.program.dto.request.CreateProgramRequest;
import com.priceacademy.backend.program.dto.request.UpdateProgramRequest;
import com.priceacademy.backend.program.dto.response.GetAllProgramsResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByIdResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByNameResponse;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class ProgramServiceImpl implements ProgramService {

    private final ProgramRepository programRepository;
    private final ProgramMapper programMapper;

    @Override
    public void create(CreateProgramRequest request)
    {
        if (programRepository.existsByName(request.getName())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Program already exists");
        }

        Program program = programMapper.toEntity(request);

        programRepository.save(program);
    }

    @Override
    public void update(Long id, UpdateProgramRequest request)
    {
        Program program = programRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Program not found"));

        if (request.getName() != null
                && !request.getName().equalsIgnoreCase(program.getName())
                && programRepository.existsByName(request.getName())) {

            throw new ResponseStatusException(HttpStatus.CONFLICT, "Program already exists");
        }

        programMapper.updateEntity(program, request);

        programRepository.save(program);
    }

    @Override
    public void delete(Long id)
    {

        Program program = programRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Program not found"));

        programRepository.delete(program);
    }

    @Override
    public GetProgramByIdResponse getById(Long id)
    {
        Program program = programRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Program not found"));

        return programMapper.toGetByIdResponse(program);
    }

    @Override
    public GetProgramByNameResponse getByName(String name)
    {
        Program program = programRepository.findByName(name)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Program not found"));

        return programMapper.toGetByNameResponse(program);
    }
    @Override
    public Page<GetAllProgramsResponse> getAllPrograms(Pageable pageable) {

        return programRepository.findAll(pageable)
                .map(programMapper::toGetAllResponse);
    }
    @Override
    public Page<GetAllProgramsResponse> getAllActivePrograms(Pageable pageable) {

        return programRepository.findAllByActiveTrue(pageable)
                .map(programMapper::toGetAllResponse);
    }
}

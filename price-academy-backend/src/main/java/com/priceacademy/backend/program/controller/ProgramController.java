package com.priceacademy.backend.program.controller;
import com.priceacademy.backend.program.dto.request.CreateProgramRequest;
import com.priceacademy.backend.program.dto.request.UpdateProgramRequest;
import com.priceacademy.backend.program.dto.response.GetAllProgramsResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByIdResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByNameResponse;
import com.priceacademy.backend.program.service.ProgramService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/programs")
@RequiredArgsConstructor
public class ProgramController {

    private final ProgramService programService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public void create(@Valid @RequestBody CreateProgramRequest request) {
        programService.create(request);
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void update(@PathVariable Long id,
                       @Valid @RequestBody UpdateProgramRequest request) {
        programService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) {
        programService.delete(id);
    }

    @GetMapping("/{id}")
    public GetProgramByIdResponse getById(@PathVariable Long id) {
        return programService.getById(id);
    }

    @GetMapping("/name/{name}")
    public GetProgramByNameResponse getByName(@PathVariable String name) {
        return programService.getByName(name);
    }

    @GetMapping
    public Page<GetAllProgramsResponse> getAllPrograms(Pageable pageable) {
        return programService.getAllPrograms(pageable);
    }

    @GetMapping("/active")
    public Page<GetAllProgramsResponse> getAllActivePrograms(Pageable pageable) {
        return programService.getAllActivePrograms(pageable);
    }
}
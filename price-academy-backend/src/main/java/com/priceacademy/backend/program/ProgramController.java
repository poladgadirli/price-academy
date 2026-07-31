package com.priceacademy.backend.program;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.program.dto.request.CreateProgramRequest;
import com.priceacademy.backend.program.dto.request.UpdateProgramRequest;
import com.priceacademy.backend.program.dto.response.GetAllProgramsResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByIdResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByNameResponse;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/programs")
@RequiredArgsConstructor
public class ProgramController {

    private final ProgramService programService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> create(@Valid @RequestBody CreateProgramRequest request) {
        programService.create(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(BaseResponse.success(null, "Program created successfully"));
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> update(@PathVariable Long id,
                                                     @Valid @RequestBody UpdateProgramRequest request) {
        programService.update(id, request);

        return ResponseEntity.ok(BaseResponse.success(null, "Program updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        programService.delete(id);

        return ResponseEntity.ok(BaseResponse.success(null, "Program deleted successfully"));
    }

    @GetMapping("/{id:\\d+}")
    public ResponseEntity<BaseResponse<GetProgramByIdResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(programService.getById(id)));
    }

    @GetMapping("/name/{name}")
    public ResponseEntity<BaseResponse<GetProgramByNameResponse>> getByName(@PathVariable String name) {
        return ResponseEntity.ok(BaseResponse.success(programService.getByName(name)));
    }

    @GetMapping
    public ResponseEntity<BaseResponse<Page<GetAllProgramsResponse>>> getAllPrograms(Pageable pageable) {
        return ResponseEntity.ok(BaseResponse.success(programService.getAllPrograms(pageable)));
    }

    @GetMapping("/active")
    public ResponseEntity<BaseResponse<Page<GetAllProgramsResponse>>> getAllActivePrograms(Pageable pageable) {
        return ResponseEntity.ok(BaseResponse.success(programService.getAllActivePrograms(pageable)));
    }
}

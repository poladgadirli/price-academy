package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/entertainments")
@RequiredArgsConstructor
public class EntertainmentController {

    private final EntertainmentService entertainmentService;

    @GetMapping
    public BaseResponse<Page<EntertainmentResponse>> getAll(
            @RequestParam(required = false) Long programId,
            @PageableDefault(size = 16, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return BaseResponse.success(
                entertainmentService.getAll(programId, pageable),
                "Entertainments retrieved successfully"
        );
    }

    @GetMapping("/main-page")
    public BaseResponse<Page<EntertainmentResponse>> getMainPageEntertainments(
            @PageableDefault(size = 4, sort = "displayOrder", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return BaseResponse.success(
                entertainmentService.getMainPageEntertainments(pageable),
                "Main page entertainments retrieved successfully"
        );
    }

    @GetMapping("/{id}")
    public BaseResponse<EntertainmentResponse> getById(@PathVariable Long id) {
        return BaseResponse.success(
                entertainmentService.getById(id),
                "Entertainment retrieved successfully"
        );
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse<Void> create(
            @Valid @RequestBody CreateEntertainmentRequest request
    ) {
        entertainmentService.create(request);

        return BaseResponse.<Void>success(
                null,
                "Entertainment created successfully"
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse<Void> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateEntertainmentRequest request
    ) {
        entertainmentService.update(id, request);

        return BaseResponse.<Void>success(
                null,
                "Entertainment updated successfully"
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public BaseResponse<Void> delete(@PathVariable Long id) {
        entertainmentService.delete(id);

        return BaseResponse.<Void>success(
                null,
                "Entertainment deleted successfully"
        );
    }
}

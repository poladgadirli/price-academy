package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface EntertainmentService {

    Page<EntertainmentResponse> getAll(Long programId, Pageable pageable);

    Page<EntertainmentResponse> getMainPageEntertainments(Pageable pageable);

    EntertainmentResponse getById(Long id);

    void create(CreateEntertainmentRequest request);

    void update(Long id, UpdateEntertainmentRequest request);

    void delete(Long id);
}

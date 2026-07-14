package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface EntertainmentService {

    Page<EntertainmentResponse> getAll(Long programId, Pageable pageable);

    List<EntertainmentResponse> getMainPageEntertainments();

    EntertainmentResponse getById(Long id);

    void create(CreateEntertainmentRequest request);

    void update(Long id, UpdateEntertainmentRequest request);

    void delete(Long id);
}

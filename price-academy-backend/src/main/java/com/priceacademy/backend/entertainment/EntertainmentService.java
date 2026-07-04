package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;

import java.util.List;

public interface EntertainmentService {

    List<EntertainmentResponse> getAll(Long programId);

    List<EntertainmentResponse> getMainPageEntertainments();

    EntertainmentResponse getById(Long id);

    void create(CreateEntertainmentRequest request);

    void update(Long id, UpdateEntertainmentRequest request);

    void delete(Long id);
}
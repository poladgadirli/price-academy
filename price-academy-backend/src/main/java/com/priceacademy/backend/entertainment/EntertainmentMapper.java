package com.priceacademy.backend.entertainment;

import com.priceacademy.backend.entertainment.dto.request.CreateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.request.UpdateEntertainmentRequest;
import com.priceacademy.backend.entertainment.dto.response.EntertainmentResponse;
import org.springframework.stereotype.Component;

@Component
public class EntertainmentMapper {

    public Entertainment toEntity(CreateEntertainmentRequest request) {
        Entertainment entertainment = new Entertainment();

        entertainment.setTitle(request.getTitle());
        entertainment.setVideoUrl(request.getVideoUrl());
        entertainment.setDisplayOrder(request.getDisplayOrder());
        entertainment.setShowOnMainPage(request.getShowOnMainPage());

        return entertainment;
    }

    public void updateEntity(Entertainment entertainment, UpdateEntertainmentRequest request) {
        if (request.getTitle() != null) {
            entertainment.setTitle(request.getTitle());
        }

        if (request.getVideoUrl() != null) {
            entertainment.setVideoUrl(request.getVideoUrl());
        }

        if (request.getDisplayOrder() != null) {
            entertainment.setDisplayOrder(request.getDisplayOrder());
        }

        if (request.getShowOnMainPage() != null) {
            entertainment.setShowOnMainPage(request.getShowOnMainPage());
        }
    }

    public EntertainmentResponse toResponse(Entertainment entertainment) {
        return EntertainmentResponse.builder()
                .id(entertainment.getId())
                .title(entertainment.getTitle())
                .videoUrl(entertainment.getVideoUrl())
                .displayOrder(entertainment.getDisplayOrder())
                .showOnMainPage(entertainment.getShowOnMainPage())
                .programId(entertainment.getProgram().getId())
                .programName(entertainment.getProgram().getName())
                .build();
    }
}
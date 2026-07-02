package com.priceacademy.backend.teacher;

import com.priceacademy.backend.common.BaseResponse;
import com.priceacademy.backend.storage.FileStorageService;
import com.priceacademy.backend.teacher.dto.response.TeacherImageUploadResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/teacher-images")
@RequiredArgsConstructor
public class TeacherImageController {

    private final FileStorageService fileStorageService;

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<TeacherImageUploadResponse>> upload(
            @RequestParam("file") MultipartFile file
    ) {
        String imageUrl = fileStorageService.uploadTeacherImage(file);

        TeacherImageUploadResponse response = TeacherImageUploadResponse.builder()
                .imageUrl(imageUrl)
                .build();

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(BaseResponse.success(response, "Teacher image uploaded successfully"));
    }
}
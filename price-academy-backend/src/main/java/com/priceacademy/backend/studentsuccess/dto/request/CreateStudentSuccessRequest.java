package com.priceacademy.backend.studentsuccess.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateStudentSuccessRequest {

    @NotBlank(message = "Student name is required")
    @Size(max = 100, message = "Student name must be at most 100 characters")
    private String studentName;

    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must be at most 200 characters")
    private String title;

    private String description;

    @Size(max = 500, message = "YouTube URL must be at most 500 characters")
    private String youtubeUrl;

    @NotNull(message = "Display order is required")
    @Min(value = 1, message = "Display order must be at least 1")
    private Integer displayOrder;
}

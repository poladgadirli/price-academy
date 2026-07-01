package com.priceacademy.backend.program.dto.request;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProgramRequest
{

    @Size(max = 100, message = "Program name cannot exceed 100 characters")
    private String name;

    @Size(max = 255, message = "Short description cannot exceed 255 characters")
    private String shortDescription;

    private String description;

    private Boolean active;
}

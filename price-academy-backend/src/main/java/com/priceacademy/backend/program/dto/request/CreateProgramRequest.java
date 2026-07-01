package com.priceacademy.backend.program.dto.request;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class CreateProgramRequest
{
    @NotBlank(message = "Program name is required")
    @Size(max = 100)
    private String name;

    @NotBlank(message = "Short description is required")
    @Size(max = 255)
    private String shortDescription;

    @NotBlank(message = "Description is required")
    private String description;

    private Boolean active;
}

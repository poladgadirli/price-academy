package com.priceacademy.backend.program.dto.response;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GetProgramByNameResponse
{
    private Long id;

    private String name;

    private String shortDescription;

    private String description;

    private Boolean active;
}
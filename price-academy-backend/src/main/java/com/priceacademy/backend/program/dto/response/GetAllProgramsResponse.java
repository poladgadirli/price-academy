package com.priceacademy.backend.program.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GetAllProgramsResponse
{
    private Long id;
    private String name;
    private String shortDescription;
    private Boolean active;
}

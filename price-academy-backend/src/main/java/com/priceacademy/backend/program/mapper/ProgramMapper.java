package com.priceacademy.backend.program.mapper;

import com.priceacademy.backend.program.Program;
import com.priceacademy.backend.program.dto.request.CreateProgramRequest;
import com.priceacademy.backend.program.dto.request.UpdateProgramRequest;
import com.priceacademy.backend.program.dto.response.GetAllProgramsResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByIdResponse;
import com.priceacademy.backend.program.dto.response.GetProgramByNameResponse;
import org.springframework.stereotype.Component;

@Component
public class ProgramMapper {

    public Program toEntity(CreateProgramRequest request)
    {
        Program program = new Program();

        program.setName(request.getName());
        program.setShortDescription(request.getShortDescription());
        program.setDescription(request.getDescription());

        if (request.getActive() != null) {
            program.setActive(request.getActive());
        }

        return program;
    }
    public void updateEntity(Program program, UpdateProgramRequest request) {

        if (request.getName() != null) {
            program.setName(request.getName());
        }

        if (request.getShortDescription() != null) {
            program.setShortDescription(request.getShortDescription());
        }

        if (request.getDescription() != null) {
            program.setDescription(request.getDescription());
        }

        if (request.getActive() != null) {
            program.setActive(request.getActive());
        }
    }
    public GetProgramByIdResponse toGetByIdResponse(Program program) {

        GetProgramByIdResponse response = new GetProgramByIdResponse();

        response.setId(program.getId());
        response.setName(program.getName());
        response.setShortDescription(program.getShortDescription());
        response.setDescription(program.getDescription());
        response.setActive(program.getActive());

        return response;
    }
    public GetProgramByNameResponse toGetByNameResponse(Program program)
    {
        GetProgramByNameResponse response= new GetProgramByNameResponse();

        response.setId(program.getId());
        response.setName(program.getName());
        response.setShortDescription(program.getShortDescription());
        response.setDescription(program.getDescription());
        response.setActive(program.getActive());

        return response;
    }

    public GetAllProgramsResponse toGetAllResponse(Program program) {

        GetAllProgramsResponse response = new GetAllProgramsResponse();

        response.setId(program.getId());
        response.setName(program.getName());
        response.setShortDescription(program.getShortDescription());
        response.setActive(program.getActive());

        return response;
    }
}
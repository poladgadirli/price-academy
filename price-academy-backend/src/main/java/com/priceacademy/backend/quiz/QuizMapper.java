package com.priceacademy.backend.quiz;

import com.priceacademy.backend.quiz.dto.request.CreateQuizRequest;
import com.priceacademy.backend.quiz.dto.request.UpdateQuizRequest;
import com.priceacademy.backend.quiz.dto.response.GetAllQuizzesResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizByIdResponse;
import com.priceacademy.backend.quiz.dto.response.GetQuizzesByProgramIdResponse;
import org.springframework.stereotype.Component;

@Component
public class QuizMapper {

    public Quiz toEntity(CreateQuizRequest request) {

        Quiz quiz = new Quiz();

        quiz.setTitle(request.getTitle());
        quiz.setDescription(request.getDescription());
        quiz.setYoutubeUrl(request.getYoutubeUrl());
        quiz.setOptionA(request.getOptionA());
        quiz.setOptionB(request.getOptionB());
        quiz.setOptionC(request.getOptionC());
        quiz.setCorrectOption(request.getCorrectOption());
        quiz.setExplanation(request.getExplanation());
        quiz.setDisplayOrder(request.getDisplayOrder());
        quiz.setShowOnMainPage(request.getShowOnMainPage());

        if (request.getActive() != null) {
            quiz.setActive(request.getActive());
        }

        return quiz;
    }

    public void updateEntity(Quiz quiz, UpdateQuizRequest request) {

        if (request.getTitle() != null) {
            quiz.setTitle(request.getTitle());
        }

        if (request.getDescription() != null) {
            quiz.setDescription(request.getDescription());
        }

        if (request.getYoutubeUrl() != null) {
            quiz.setYoutubeUrl(request.getYoutubeUrl());
        }

        if (request.getOptionA() != null) {
            quiz.setOptionA(request.getOptionA());
        }

        if (request.getOptionB() != null) {
            quiz.setOptionB(request.getOptionB());
        }

        if (request.getOptionC() != null) {
            quiz.setOptionC(request.getOptionC());
        }

        if (request.getCorrectOption() != null) {
            quiz.setCorrectOption(request.getCorrectOption());
        }

        if (request.getExplanation() != null) {
            quiz.setExplanation(request.getExplanation());
        }

        if (request.getDisplayOrder() != null) {
            quiz.setDisplayOrder(request.getDisplayOrder());
        }

        if (request.getShowOnMainPage() != null) {
            quiz.setShowOnMainPage(request.getShowOnMainPage());
        }

        if (request.getActive() != null) {
            quiz.setActive(request.getActive());
        }
    }

    public GetQuizByIdResponse toGetByIdResponse(Quiz quiz) {

        GetQuizByIdResponse response = new GetQuizByIdResponse();

        response.setId(quiz.getId());
        response.setProgramId(quiz.getProgram().getId());
        response.setProgramName(quiz.getProgram().getName());
        response.setTitle(quiz.getTitle());
        response.setDescription(quiz.getDescription());
        response.setYoutubeUrl(quiz.getYoutubeUrl());
        response.setOptionA(quiz.getOptionA());
        response.setOptionB(quiz.getOptionB());
        response.setOptionC(quiz.getOptionC());
        response.setCorrectOption(quiz.getCorrectOption());
        response.setExplanation(quiz.getExplanation());
        response.setDisplayOrder(quiz.getDisplayOrder());
        response.setShowOnMainPage(quiz.getShowOnMainPage());
        response.setActive(quiz.getActive());

        return response;
    }

    public GetAllQuizzesResponse toGetAllResponse(Quiz quiz) {

        GetAllQuizzesResponse response = new GetAllQuizzesResponse();

        response.setId(quiz.getId());
        response.setProgramId(quiz.getProgram().getId());
        response.setProgramName(quiz.getProgram().getName());
        response.setTitle(quiz.getTitle());
        response.setDescription(quiz.getDescription());
        response.setYoutubeUrl(quiz.getYoutubeUrl());
        response.setOptionA(quiz.getOptionA());
        response.setOptionB(quiz.getOptionB());
        response.setOptionC(quiz.getOptionC());
        response.setCorrectOption(quiz.getCorrectOption());
        response.setExplanation(quiz.getExplanation());
        response.setDisplayOrder(quiz.getDisplayOrder());
        response.setShowOnMainPage(quiz.getShowOnMainPage());
        response.setActive(quiz.getActive());

        return response;
    }

    public GetQuizzesByProgramIdResponse toGetByProgramIdResponse(Quiz quiz) {

        GetQuizzesByProgramIdResponse response =
                new GetQuizzesByProgramIdResponse();

        response.setId(quiz.getId());
        response.setTitle(quiz.getTitle());
        response.setDescription(quiz.getDescription());
        response.setActive(quiz.getActive());

        return response;
    }
}

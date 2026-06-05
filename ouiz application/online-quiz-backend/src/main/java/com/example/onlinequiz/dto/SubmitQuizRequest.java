package com.example.onlinequiz.dto;

import lombok.Data;

import java.util.List;

/**
 * Request body for submitting a completed quiz attempt.
 */
@Data
public class SubmitQuizRequest {
    private Long attemptId;
    private List<SubmitAnswerDTO> answers;
}

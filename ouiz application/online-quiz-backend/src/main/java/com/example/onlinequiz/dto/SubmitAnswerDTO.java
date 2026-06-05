package com.example.onlinequiz.dto;

import lombok.Data;

/**
 * Represents a single answer submission for one question.
 */
@Data
public class SubmitAnswerDTO {
    private Long questionId;
    private String selectedAnswer; // A, B, C, or D
}

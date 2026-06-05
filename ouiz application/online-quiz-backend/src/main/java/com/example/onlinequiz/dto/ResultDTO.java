package com.example.onlinequiz.dto;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * DTO returned after quiz submission or when listing past results.
 */
@Data
public class ResultDTO {
    private Long attemptId;
    private Long quizId;
    private String quizTitle;
    private String userName;
    private String userEmail;
    private Integer score;
    private Integer totalQuestions;
    private LocalDateTime attemptedAt;

    /** Computed percentage score. */
    public double getPercentage() {
        if (totalQuestions == null || totalQuestions == 0) return 0;
        return (score * 100.0) / totalQuestions;
    }
}

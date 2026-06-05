package com.example.onlinequiz.controller;

import com.example.onlinequiz.dto.QuestionDTO;
import com.example.onlinequiz.dto.QuizDTO;
import com.example.onlinequiz.service.QuestionService;
import com.example.onlinequiz.service.QuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Public quiz endpoints accessible by authenticated users.
 */
@RestController
@RequestMapping("/api/quizzes")
public class QuizController {

    @Autowired
    private QuizService quizService;

    @Autowired
    private QuestionService questionService;

    /** GET /api/quizzes – list all quizzes */
    @GetMapping
    public ResponseEntity<List<QuizDTO>> getAllQuizzes() {
        return ResponseEntity.ok(quizService.getAllQuizzes());
    }

    /** GET /api/quizzes/{id} – get quiz details */
    @GetMapping("/{id}")
    public ResponseEntity<?> getQuizById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(quizService.getQuizById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /** GET /api/quizzes/{id}/questions – get questions for a quiz */
    @GetMapping("/{id}/questions")
    public ResponseEntity<List<QuestionDTO>> getQuestions(@PathVariable Long id) {
        return ResponseEntity.ok(questionService.getQuestionsByQuizId(id));
    }
}

package com.example.onlinequiz.controller;

import com.example.onlinequiz.dto.*;
import com.example.onlinequiz.entity.User;
import com.example.onlinequiz.repository.UserRepository;
import com.example.onlinequiz.service.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Admin-only endpoints for managing quizzes, questions, users, and results.
 * All routes are protected by ROLE_ADMIN (enforced in SecurityConfig).
 */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private QuizService quizService;

    @Autowired
    private QuestionService questionService;

    @Autowired
    private AttemptService attemptService;

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    // ---- Quiz management ------------------------------------------------

    /** POST /api/admin/quizzes */
    @PostMapping("/quizzes")
    public ResponseEntity<?> createQuiz(@Valid @RequestBody QuizDTO dto, Authentication auth) {
        try {
            Long adminId = getAdminId(auth);
            return ResponseEntity.ok(quizService.createQuiz(dto, adminId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** PUT /api/admin/quizzes/{id} */
    @PutMapping("/quizzes/{id}")
    public ResponseEntity<?> updateQuiz(@PathVariable Long id,
                                        @Valid @RequestBody QuizDTO dto) {
        try {
            return ResponseEntity.ok(quizService.updateQuiz(id, dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** DELETE /api/admin/quizzes/{id} */
    @DeleteMapping("/quizzes/{id}")
    public ResponseEntity<?> deleteQuiz(@PathVariable Long id) {
        try {
            quizService.deleteQuiz(id);
            return ResponseEntity.ok(Map.of("message", "Quiz deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ---- Question management --------------------------------------------

    /** POST /api/admin/questions */
    @PostMapping("/questions")
    public ResponseEntity<?> createQuestion(@Valid @RequestBody QuestionDTO dto) {
        try {
            return ResponseEntity.ok(questionService.createQuestion(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** PUT /api/admin/questions/{id} */
    @PutMapping("/questions/{id}")
    public ResponseEntity<?> updateQuestion(@PathVariable Long id,
                                            @Valid @RequestBody QuestionDTO dto) {
        try {
            return ResponseEntity.ok(questionService.updateQuestion(id, dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** DELETE /api/admin/questions/{id} */
    @DeleteMapping("/questions/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
        try {
            questionService.deleteQuestion(id);
            return ResponseEntity.ok(Map.of("message", "Question deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ---- Results & Users ------------------------------------------------

    /** GET /api/admin/results – all user results */
    @GetMapping("/results")
    public ResponseEntity<List<ResultDTO>> getAllResults() {
        return ResponseEntity.ok(attemptService.getAllResults());
    }

    /** GET /api/admin/users – all registered users */
    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // ---- Helper ---------------------------------------------------------

    private Long getAdminId(Authentication auth) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin user not found"));
        return user.getId();
    }
}

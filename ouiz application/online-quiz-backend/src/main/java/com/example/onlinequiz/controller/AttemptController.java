package com.example.onlinequiz.controller;

import com.example.onlinequiz.dto.ResultDTO;
import com.example.onlinequiz.dto.SubmitQuizRequest;
import com.example.onlinequiz.entity.User;
import com.example.onlinequiz.repository.UserRepository;
import com.example.onlinequiz.service.AttemptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Handles starting a quiz and submitting answers.
 */
@RestController
@RequestMapping("/api/attempts")
public class AttemptController {

    @Autowired
    private AttemptService attemptService;

    @Autowired
    private UserRepository userRepository;

    /** POST /api/attempts/start/{quizId} – start a quiz attempt */
    @PostMapping("/start/{quizId}")
    public ResponseEntity<?> startAttempt(@PathVariable Long quizId, Authentication auth) {
        try {
            Long userId = getUserId(auth);
            Long attemptId = attemptService.startAttempt(quizId, userId);
            return ResponseEntity.ok(Map.of("attemptId", attemptId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** POST /api/attempts/submit – submit answers and get score */
    @PostMapping("/submit")
    public ResponseEntity<?> submitAttempt(@RequestBody SubmitQuizRequest request,
                                           Authentication auth) {
        try {
            Long userId = getUserId(auth);
            ResultDTO result = attemptService.submitAttempt(request, userId);
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ---- Helper ---------------------------------------------------------

    private Long getUserId(Authentication auth) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
}

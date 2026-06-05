package com.example.onlinequiz.controller;

import com.example.onlinequiz.dto.ResultDTO;
import com.example.onlinequiz.entity.User;
import com.example.onlinequiz.repository.UserRepository;
import com.example.onlinequiz.service.AttemptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Returns quiz result history for the logged-in user.
 */
@RestController
@RequestMapping("/api/results")
public class ResultController {

    @Autowired
    private AttemptService attemptService;

    @Autowired
    private UserRepository userRepository;

    /** GET /api/results/my-results – results for the authenticated user */
    @GetMapping("/my-results")
    public ResponseEntity<List<ResultDTO>> myResults(Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(attemptService.getResultsByUser(userId));
    }

    // ---- Helper ---------------------------------------------------------

    private Long getUserId(Authentication auth) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
}

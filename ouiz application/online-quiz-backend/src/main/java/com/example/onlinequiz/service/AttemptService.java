package com.example.onlinequiz.service;

import com.example.onlinequiz.dto.ResultDTO;
import com.example.onlinequiz.dto.SubmitAnswerDTO;
import com.example.onlinequiz.dto.SubmitQuizRequest;
import com.example.onlinequiz.entity.*;
import com.example.onlinequiz.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Handles starting a quiz attempt and submitting answers.
 */
@Service
public class AttemptService {

    @Autowired
    private QuizAttemptRepository attemptRepository;

    @Autowired
    private UserAnswerRepository userAnswerRepository;

    @Autowired
    private QuizRepository quizRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private QuestionRepository questionRepository;

    /**
     * Creates a new QuizAttempt record (score null until submitted).
     * Returns the attempt ID so the frontend can reference it on submit.
     */
    @Transactional
    public Long startAttempt(Long quizId, Long userId) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found: " + quizId));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        QuizAttempt attempt = new QuizAttempt();
        attempt.setQuiz(quiz);
        attempt.setUser(user);
        attempt.setScore(0);
        attempt.setTotalQuestions(questionRepository.findByQuizId(quizId).size());

        return attemptRepository.save(attempt).getId();
    }

    /**
     * Scores the submitted answers and persists UserAnswer records.
     * Returns a ResultDTO with the final score.
     */
    @Transactional
    public ResultDTO submitAttempt(SubmitQuizRequest request, Long userId) {
        QuizAttempt attempt = attemptRepository.findById(request.getAttemptId())
                .orElseThrow(() -> new RuntimeException("Attempt not found: " + request.getAttemptId()));

        // Security: ensure the attempt belongs to the requesting user
        if (!attempt.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized: attempt does not belong to user");
        }

        int score = 0;
        List<UserAnswer> answers = new ArrayList<>();

        for (SubmitAnswerDTO answerDTO : request.getAnswers()) {
            Question question = questionRepository.findById(answerDTO.getQuestionId())
                    .orElseThrow(() -> new RuntimeException("Question not found: " + answerDTO.getQuestionId()));

            boolean correct = question.getCorrectAnswer()
                    .equalsIgnoreCase(answerDTO.getSelectedAnswer());
            if (correct) score++;

            UserAnswer ua = new UserAnswer();
            ua.setAttempt(attempt);
            ua.setQuestion(question);
            ua.setSelectedAnswer(answerDTO.getSelectedAnswer());
            ua.setIsCorrect(correct);
            answers.add(ua);
        }

        userAnswerRepository.saveAll(answers);

        attempt.setScore(score);
        attempt.setTotalQuestions(answers.size());
        attemptRepository.save(attempt);

        return buildResultDTO(attempt);
    }

    /** Returns all past results for the given user. */
    public List<ResultDTO> getResultsByUser(Long userId) {
        return attemptRepository.findByUserId(userId).stream()
                .map(this::buildResultDTO)
                .toList();
    }

    /** Returns all results (admin use). */
    public List<ResultDTO> getAllResults() {
        return attemptRepository.findAll().stream()
                .map(this::buildResultDTO)
                .toList();
    }

    // ---- Helpers --------------------------------------------------------

    private ResultDTO buildResultDTO(QuizAttempt attempt) {
        ResultDTO dto = new ResultDTO();
        dto.setAttemptId(attempt.getId());
        dto.setQuizId(attempt.getQuiz().getId());
        dto.setQuizTitle(attempt.getQuiz().getTitle());
        dto.setUserName(attempt.getUser().getName());
        dto.setUserEmail(attempt.getUser().getEmail());
        dto.setScore(attempt.getScore());
        dto.setTotalQuestions(attempt.getTotalQuestions());
        dto.setAttemptedAt(attempt.getAttemptedAt());
        return dto;
    }
}

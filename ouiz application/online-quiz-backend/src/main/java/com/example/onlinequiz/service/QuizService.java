package com.example.onlinequiz.service;

import com.example.onlinequiz.dto.QuizDTO;
import com.example.onlinequiz.entity.Quiz;
import com.example.onlinequiz.repository.QuestionRepository;
import com.example.onlinequiz.repository.QuizRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Business logic for quiz management.
 */
@Service
public class QuizService {

    @Autowired
    private QuizRepository quizRepository;

    @Autowired
    private QuestionRepository questionRepository;

    // ---- Mapping helpers ------------------------------------------------

    private QuizDTO toDTO(Quiz quiz) {
        QuizDTO dto = new QuizDTO();
        dto.setId(quiz.getId());
        dto.setTitle(quiz.getTitle());
        dto.setDescription(quiz.getDescription());
        dto.setDuration(quiz.getDuration());
        dto.setCreatedBy(quiz.getCreatedBy());
        // Count questions eagerly
        dto.setQuestionCount(questionRepository.findByQuizId(quiz.getId()).size());
        return dto;
    }

    private Quiz toEntity(QuizDTO dto) {
        Quiz quiz = new Quiz();
        quiz.setId(dto.getId());
        quiz.setTitle(dto.getTitle());
        quiz.setDescription(dto.getDescription());
        quiz.setDuration(dto.getDuration());
        quiz.setCreatedBy(dto.getCreatedBy());
        return quiz;
    }

    // ---- Public methods -------------------------------------------------

    public List<QuizDTO> getAllQuizzes() {
        return quizRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public QuizDTO getQuizById(Long id) {
        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + id));
        return toDTO(quiz);
    }

    public QuizDTO createQuiz(QuizDTO dto, Long adminId) {
        dto.setCreatedBy(adminId);
        Quiz saved = quizRepository.save(toEntity(dto));
        return toDTO(saved);
    }

    public QuizDTO updateQuiz(Long id, QuizDTO dto) {
        Quiz existing = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + id));
        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setDuration(dto.getDuration());
        return toDTO(quizRepository.save(existing));
    }

    public void deleteQuiz(Long id) {
        if (!quizRepository.existsById(id)) {
            throw new RuntimeException("Quiz not found with id: " + id);
        }
        quizRepository.deleteById(id);
    }
}

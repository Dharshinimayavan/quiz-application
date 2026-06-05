package com.example.onlinequiz.service;

import com.example.onlinequiz.dto.QuestionDTO;
import com.example.onlinequiz.entity.Question;
import com.example.onlinequiz.entity.Quiz;
import com.example.onlinequiz.repository.QuestionRepository;
import com.example.onlinequiz.repository.QuizRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Business logic for question management.
 */
@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private QuizRepository quizRepository;

    // ---- Mapping helpers ------------------------------------------------

    public QuestionDTO toDTO(Question q) {
        QuestionDTO dto = new QuestionDTO();
        dto.setId(q.getId());
        dto.setQuizId(q.getQuiz().getId());
        dto.setQuestionText(q.getQuestionText());
        dto.setOptionA(q.getOptionA());
        dto.setOptionB(q.getOptionB());
        dto.setOptionC(q.getOptionC());
        dto.setOptionD(q.getOptionD());
        dto.setCorrectAnswer(q.getCorrectAnswer());
        return dto;
    }

    private Question toEntity(QuestionDTO dto) {
        Quiz quiz = quizRepository.findById(dto.getQuizId())
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + dto.getQuizId()));

        Question q = new Question();
        q.setId(dto.getId());
        q.setQuiz(quiz);
        q.setQuestionText(dto.getQuestionText());
        q.setOptionA(dto.getOptionA());
        q.setOptionB(dto.getOptionB());
        q.setOptionC(dto.getOptionC());
        q.setOptionD(dto.getOptionD());
        q.setCorrectAnswer(dto.getCorrectAnswer().toUpperCase());
        return q;
    }

    // ---- Public methods -------------------------------------------------

    public List<QuestionDTO> getQuestionsByQuizId(Long quizId) {
        return questionRepository.findByQuizId(quizId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public QuestionDTO createQuestion(QuestionDTO dto) {
        return toDTO(questionRepository.save(toEntity(dto)));
    }

    public QuestionDTO updateQuestion(Long id, QuestionDTO dto) {
        Question existing = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + id));
        existing.setQuestionText(dto.getQuestionText());
        existing.setOptionA(dto.getOptionA());
        existing.setOptionB(dto.getOptionB());
        existing.setOptionC(dto.getOptionC());
        existing.setOptionD(dto.getOptionD());
        existing.setCorrectAnswer(dto.getCorrectAnswer().toUpperCase());
        return toDTO(questionRepository.save(existing));
    }

    public void deleteQuestion(Long id) {
        if (!questionRepository.existsById(id)) {
            throw new RuntimeException("Question not found with id: " + id);
        }
        questionRepository.deleteById(id);
    }
}

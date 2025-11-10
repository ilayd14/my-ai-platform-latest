package com.quillifyai.service;

import com.quillifyai.dto.QuizCreateRequest;
import com.quillifyai.dto.QuizDetailResponse;
import com.quillifyai.dto.QuizSummaryResponse;
import com.quillifyai.model.Question;
import com.quillifyai.model.QuestionType;
import com.quillifyai.model.Quiz;
import com.quillifyai.model.QuizResult;
import com.quillifyai.model.User;
import com.quillifyai.repository.QuestionRepository;
import com.quillifyai.repository.QuizRepository;
import com.quillifyai.repository.QuizResultRepository;
import com.quillifyai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

import com.fasterxml.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class QuizService {
    private final QuizRepository quizRepo;
    private final QuestionRepository questionRepo;
    private final UserRepository userRepo;
    private final QuizResultRepository resultRepo;
    private final FileParser fileParser;
    private final AiService aiService;

    @Transactional
    public QuizDetailResponse createQuiz(MultipartFile file, QuizCreateRequest req, Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Kullanıcı bulunamadı"));

        String content = fileParser.extractText(file);

        Quiz quiz = Quiz.builder()
                .title(req.getTitle() == null || req.getTitle().isBlank() ? "Yeni Quiz" : req.getTitle())
                .createdAt(LocalDateTime.now())
                .user(user)
                .questions(new ArrayList<>()) // Initialize empty list to avoid NPE
                .build();
        
        Quiz savedQuiz = quizRepo.save(quiz);

        List<Question> generatedQuestions = aiService.generateQuestionsFromText(
                content,
                req.getType(),
                req.getMcqCount(),
                req.getOpenCount(),
                savedQuiz
        );
        
        if (generatedQuestions != null && !generatedQuestions.isEmpty()) {
            for (Question question : generatedQuestions) {
                question.setQuiz(savedQuiz);
                questionRepo.save(question);
            }
            savedQuiz.setQuestions(generatedQuestions);
        }
        
        // Convert to DTO
        return convertToQuizDetailResponse(savedQuiz);
    }

    public List<QuizSummaryResponse> getQuizzesByUser(Long userId) {
        return quizRepo.findByUserId(userId).stream()
                .sorted((q1, q2) -> q2.getCreatedAt().compareTo(q1.getCreatedAt()))
                .map(this::convertToQuizSummaryResponse)
                .collect(Collectors.toList());
    }

    public QuizDetailResponse getQuizDetail(Long quizId) {
        Quiz quiz = quizRepo.findById(quizId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz bulunamadı"));
        return convertToQuizDetailResponse(quiz);
    }

    @Transactional
    public Map<String, Object> submitQuiz(Long quizId, Long userId, Map<Long, String> answers) {
        Quiz q = quizRepo.findById(quizId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz bulunamadı"));

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Kullanıcı bulunamadı"));

        int total = q.getQuestions().size();
        int correct = 0;

        for (Question question : q.getQuestions()) {
            if (QuestionType.MULTIPLE.equals(question.getType())) {
                String userAnswer = answers.get(question.getId());
                if (userAnswer != null && userAnswer.equalsIgnoreCase(question.getCorrectAnswer())) {
                    correct++;
                }
            }
        }

        double score = Math.round(((double) correct / total) * 1000.0) / 10.0;

        // sonucu kaydet
        QuizResult result = QuizResult.builder()
                .quiz(q)
                .user(user)
                .correctCount(correct)
                .totalCount(total)
                .score(score)
                .answersJson(writeJson(answers))
                .build();
        resultRepo.save(result);

        Map<String, Object> response = new HashMap<>();
        response.put("quizId", quizId);
        response.put("userId", userId);
        response.put("correct", correct);
        response.put("total", total);
        response.put("score", score);
        response.put("resultId", result.getId());
        
        return response;
    }

    private String writeJson(Object obj) {
        try { 
            return new ObjectMapper().writeValueAsString(obj); 
        } catch (Exception e) { 
            return "{}"; 
        }
    }
    
    private QuizDetailResponse convertToQuizDetailResponse(Quiz quiz) {
        if (quiz == null) return null;
        
        return QuizDetailResponse.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .createdAt(quiz.getCreatedAt().toString())
                // Add other necessary fields
                .build();
    }
    
    private QuizSummaryResponse convertToQuizSummaryResponse(Quiz quiz) {
        if (quiz == null) return null;
        
        return QuizSummaryResponse.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .createdAt(quiz.getCreatedAt().toString())
                // Add other necessary fields
                .build();
    }

}

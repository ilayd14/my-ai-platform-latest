package com.quillifyai.controller;

import com.quillifyai.dto.QuizCreateRequest;
import com.quillifyai.dto.QuizDetailResponse;
import com.quillifyai.dto.QuizSummaryResponse;
import com.quillifyai.model.Question;
import com.quillifyai.model.QuestionType;
import com.quillifyai.model.Quiz;
import com.quillifyai.model.QuizResult;
import com.quillifyai.repository.QuizRepository;
import com.quillifyai.repository.QuizResultRepository;
import com.quillifyai.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/quiz")
@RequiredArgsConstructor
public class QuizController {
    private final QuizService quizService;
    private final QuizRepository quizRepository;
    private final QuizResultRepository quizResultRepository;

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public QuizDetailResponse upload(
            @RequestPart("file") MultipartFile file,
            @RequestPart("payload") QuizCreateRequest payload,
            @RequestParam("userId") Long userId
    ) {
        return quizService.createQuiz(file, payload, userId);
    }

    @GetMapping("/user/{userId}")
    public List<QuizSummaryResponse> list(@PathVariable Long userId) {
        return quizService.getQuizzesByUser(userId);
    }

    @GetMapping("/{quizId}")
    public QuizDetailResponse detail(@PathVariable Long quizId) {
        return quizService.getQuizDetail(quizId);
    }

    @PostMapping("/{quizId}/submit")
    public ResponseEntity<Map<String, Object>> submitQuiz(
            @PathVariable Long quizId,
            @RequestParam Long userId,
            @RequestBody Map<Long, String> answers
    ) {
        return ResponseEntity.ok(quizService.submitQuiz(quizId, userId, answers));
    }

    @PostMapping("/{quizId}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateQuiz(
            @PathVariable Long quizId,
            @RequestBody Map<Long, String> answers
    ) {
        Quiz q = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz bulunamadı"));

        int total = q.getQuestions().size();
        int correct = 0;

        for (Question question : q.getQuestions()) {
            if (question.getType() == QuestionType.MULTIPLE) {
                String userAnswer = answers.get(question.getId());
                if (userAnswer != null && userAnswer.equalsIgnoreCase(question.getCorrectAnswer())) {
                    correct++;
                }
            }
        }

        double score = ((double) correct / total) * 100.0;

        Map<String, Object> result = Map.of(
                "quizId", quizId,
                "total", total,
                "correct", correct,
                "score", Math.round(score * 10) / 10.0
        );

        return ResponseEntity.ok(result);
    }

    @GetMapping("/{quizId}/result/{resultId}")
    public ResponseEntity<QuizResult> getQuizResult(
            @PathVariable Long quizId,
            @PathVariable Long resultId
    ) {
        QuizResult result = quizResultRepository.findById(resultId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sonuç bulunamadı"));
        return ResponseEntity.ok(result);
    }
}

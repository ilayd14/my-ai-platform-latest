package com.quillifyai.mapper;

import com.quillifyai.dto.OptionItem;
import com.quillifyai.dto.QuestionResponse;
import com.quillifyai.dto.QuizDetailResponse;
import com.quillifyai.dto.QuizSummaryResponse;
import com.quillifyai.dto.UserResponse;
import com.quillifyai.model.Quiz;
import com.quillifyai.model.User;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class EntityMapper {
    public UserResponse toUserResponse(User u) {
        if (u == null) return null;
        return UserResponse.builder()
                .id(u.getId())
                .email(u.getEmail())
                .fullName(u.getFullName())
                .about(u.getAbout())
                .createdAt(u.getCreatedAt())
                .updatedAt(u.getUpdatedAt())
                .build();
    }

    public QuizSummaryResponse toQuizSummary(Quiz q) {
        return QuizSummaryResponse.builder()
                .id(q.getId())
                .title(q.getTitle())
                .createdAt(q.getCreatedAt().toString())
                .questionCount(q.getQuestions() == null ? 0 : q.getQuestions().size())
                .build();
    }

    public QuizDetailResponse toQuizDetail(Quiz q) {
        List<QuestionResponse> qs = q.getQuestions().stream()
            .map(question -> {
                // Convert List<String> options to List<OptionItem>
                List<OptionItem> optionItems = new ArrayList<>();
                if (question.getOptions() != null) {
                    int optionIndex = 0;
                optionItems = question.getOptions().stream()
                        .map(option -> {
                            String key = String.valueOf((char)('A' + optionIndex));
                            return new OptionItem(key, option);
                        })
                        .collect(Collectors.toList());
                }
                
                return QuestionResponse.builder()
                    .id(question.getId())
                    .text(question.getQuestionText())
                    .type(question.getType().name())
                    .options(optionItems)
                    .correctAnswer(question.getCorrectAnswer())
                    .build();
            })
            .collect(Collectors.toList());

        return QuizDetailResponse.builder()
                .id(q.getId())
                .title(q.getTitle())
                .createdAt(q.getCreatedAt().toString())
                .questions(qs)
                .build();
    }
}

package com.quillifyai.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data 
@Builder
public class QuizDetailResponse {
    private Long id;
    private String title;
    private String createdAt;
    private List<QuestionResponse> questions;
}
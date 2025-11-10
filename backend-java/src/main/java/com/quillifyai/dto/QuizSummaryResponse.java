package com.quillifyai.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class QuizSummaryResponse {
    private Long id;
    private String title;
    private String createdAt; // ISO string
    private int questionCount;
}
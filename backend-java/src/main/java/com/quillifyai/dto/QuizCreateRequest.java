package com.quillifyai.dto;

import lombok.Data;

@Data
public class QuizCreateRequest {
    private String type;       // "both" | "multiple_choice" | "open_ended"
    private int mcqCount;      // 0-20
    private int openCount;     // 0-20
    private String title;      // quiz başlığı (opsiyonel)
}

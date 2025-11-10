package com.quillifyai.dto;

import lombok.Data;
import lombok.Builder;
import java.util.List;

@Data 
@Builder
public class QuestionResponse {
    private Long id;
    private String text;
    private String type; // MULTIPLE | OPEN
    private List<OptionItem> options; // open için boş
    private String correctAnswer;     // open için rehber cevap
}

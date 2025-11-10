package com.quillifyai.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OptionItem {
    private String key;   // "A", "B", "C", "D"
    private String text;
}

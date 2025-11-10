package com.quillifyai.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizResult {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double score;
    private int correctCount;
    private int totalCount;

    @Lob
    private String answersJson; // kullanıcı cevaplarını JSON olarak saklayacağız

    @ManyToOne
    private Quiz quiz;

    @ManyToOne
    private User user;
}

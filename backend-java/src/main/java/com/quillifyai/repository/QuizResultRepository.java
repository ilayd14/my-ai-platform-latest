package com.quillifyai.repository;

import com.quillifyai.model.QuizResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizResultRepository extends JpaRepository<QuizResult, Long> {
    List<QuizResult> findAllByUserIdOrderByIdDesc(Long userId);
    List<QuizResult> findAllByQuizId(Long quizId);
}

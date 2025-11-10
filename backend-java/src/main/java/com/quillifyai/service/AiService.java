package com.quillifyai.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.quillifyai.model.Question;
import com.quillifyai.model.QuestionType;
import com.quillifyai.model.Quiz;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class AiService {
    @SuppressWarnings("unused")
    private static final String ANYTHINGLLM_URL = "http://localhost:3001/api/chat";
    @SuppressWarnings("unused")
    private static final String WORKSPACE_ID = "my-workspace"; // AnythingLLM workspace ID
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<Question> generateQuestionsFromText(String content, String type, int mcqCount, int openCount, Quiz parent) {
        List<Question> questions = new ArrayList<>();
        
        // 1) Generate multiple choice questions
        for (int i = 1; i <= mcqCount; i++) {
            String qText = "Metne göre " + i + ". kritik nokta nedir?";
            List<String> options = List.of(
                "Doğruya çok yakın ifade",
                "Tamamen ilgisiz bilgi",
                "Metindeki ana mesaj",
                "Yanıltıcı ama mantıklı"
            );
            
            Question question = Question.builder()
                .quiz(parent)
                .questionText(qText)
                .type(QuestionType.MULTIPLE)
                .options(options)
                .correctAnswer("C")
                .build();
                
            questions.add(question);
        }
    
        // 2) Generate open-ended questions
        for (int i = 1; i <= openCount; i++) {
            String qText = "Metindeki " + i + ". ana fikri kendi cümlelerinle özetle.";
            
            Question question = Question.builder()
                .quiz(parent)
                .questionText(qText)
                .type(QuestionType.OPEN_ENDED)
                .correctAnswer("Özet cevabın metindeki ana fikri karşılaması beklenir.")
                .build();
                
            questions.add(question);
        }
        
        return questions;
    }

    @SuppressWarnings({"unchecked", "unused"})
    private List<Question> parseQuestions(String jsonResponse, Quiz parent) {
        List<Question> questions = new ArrayList<>();
        if (jsonResponse == null || jsonResponse.trim().isEmpty()) {
            return questions;
        }
        
        try {
            // Parse the JSON response and convert to Question objects
            List<Map<String, Object>> questionMaps = objectMapper.readValue(
                jsonResponse, 
                objectMapper.getTypeFactory().constructCollectionType(List.class, Map.class)
            );
            
            for (Map<String, Object> qMap : questionMaps) {
                Question question = Question.builder()
                    .quiz(parent)
                    .questionText((String) qMap.get("text"))
                    .type(QuestionType.valueOf(((String) qMap.get("type")).toUpperCase()))
                    .correctAnswer((String) qMap.get("correctAnswer"))
                    .build();
                
                // Set options if they exist
                if (qMap.containsKey("options")) {
                    List<String> options = (List<String>) qMap.get("options");
                    question.setOptions(options);
                }
                
                questions.add(question);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return questions;
    }
    
    @SuppressWarnings("unused")
    private String postJson(String url, Map<String, Object> body) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            
            ResponseEntity<String> response = restTemplate.postForEntity(url, request, String.class);
            return response.getBody();
        } catch (Exception e) {
            e.printStackTrace();
            return "{}";
        }
    }
    
    @SuppressWarnings("unused")
    private String writeJson(Object obj) {
        try { 
            return objectMapper.writeValueAsString(obj); 
        } catch (Exception e) { 
            return "[]"; 
        }
    }
}

package com.quillifyai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.quillifyai.repository")
@ComponentScan(basePackages = "com.quillifyai")
public class QuillifyAiApplication {
    public static void main(String[] args) {
        SpringApplication.run(QuillifyAiApplication.class, args);
    }
}

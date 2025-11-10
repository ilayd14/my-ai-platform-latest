package com.quillifyai.controller;

import com.quillifyai.dto.LoginRequest;
import com.quillifyai.dto.RegisterRequest;
import com.quillifyai.dto.UserResponse;
import com.quillifyai.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;

    @PostMapping("/register")
    public UserResponse register(@RequestBody @Valid RegisterRequest req) {
        return userService.register(req);
    }

    @PostMapping("/login")
    public UserResponse login(@RequestBody @Valid LoginRequest req) {
        return userService.login(req);
    }
}

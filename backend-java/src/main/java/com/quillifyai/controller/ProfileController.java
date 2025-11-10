package com.quillifyai.controller;

import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import com.quillifyai.service.UserService;
import com.quillifyai.dto.UserResponse;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {
    private final UserService userService;

    @PutMapping("/{userId}")
    public UserResponse update(
            @PathVariable Long userId,
            @RequestParam(required = false) String fullName,
            @RequestParam(required = false) String about,
            @RequestParam(required = false) String newPassword) {
        return userService.updateProfile(userId, fullName, about, newPassword);
    }
}

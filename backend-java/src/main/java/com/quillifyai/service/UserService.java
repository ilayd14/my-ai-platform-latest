package com.quillifyai.service;

import com.quillifyai.dto.LoginRequest;
import com.quillifyai.dto.RegisterRequest;
import com.quillifyai.dto.UserResponse;
import com.quillifyai.model.User;
import com.quillifyai.mapper.EntityMapper;
import com.quillifyai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder; // Security bölümünde tanımlayacağız
    private final EntityMapper mapper;

    public UserResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        }

        try {
            User user = User.builder()
                    .fullName(req.getFullName())
                    .email(req.getEmail())
                    .password(passwordEncoder.encode(req.getPassword()))
                    .about("Hello! I'm a new user.")
                    .build();
            
            User savedUser = userRepo.save(user);
            return mapper.toUserResponse(savedUser);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Error registering user: " + e.getMessage(), e);
        }
    }

    public UserResponse login(LoginRequest req) {
        User u = userRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Kullanıcı bulunamadı"));
        if (!passwordEncoder.matches(req.getPassword(), u.getPassword()))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Şifre hatalı");
        return mapper.toUserResponse(u); // JWT yerine şimdilik kullanıcı bilgisi dönüyoruz
    }

    public UserResponse updateProfile(Long userId, String fullName, String about, String newPassword) {
        User u = userRepo.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Kullanıcı yok"));
        if (fullName != null) u.setFullName(fullName);
        if (about != null) u.setAbout(about);
        if (newPassword != null && !newPassword.isBlank())
            u.setPassword(passwordEncoder.encode(newPassword));
        userRepo.save(u);
        return mapper.toUserResponse(u);
    }
}

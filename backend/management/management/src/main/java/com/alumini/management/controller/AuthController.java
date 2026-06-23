package com.alumini.management.controller;

import com.alumini.management.dto.request.LoginRequest;
import com.alumini.management.dto.request.RegisterRequest;
import com.alumini.management.dto.response.AuthResponse;
import com.alumini.management.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @GetMapping("/health")
    public String health() {
        return "OK";
    }

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
package com.alumini.management.service;

import com.alumini.management.dto.request.LoginRequest;
import com.alumini.management.dto.request.RegisterRequest;
import com.alumini.management.dto.response.AuthResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
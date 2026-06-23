package com.alumini.management.controller;

import com.alumini.management.dto.request.StudentProfileRequest;
import com.alumini.management.dto.response.StudentProfileResponse;
import com.alumini.management.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    @PostMapping("/create-profile")
    public StudentProfileResponse createProfile(@RequestBody StudentProfileRequest request) {
        return studentService.createProfile(request);
    }
}
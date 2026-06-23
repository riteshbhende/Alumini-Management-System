package com.alumini.management.controller;

import com.alumini.management.dto.request.AlumniProfileRequest;
import com.alumini.management.dto.response.AlumniProfileResponse;
import com.alumini.management.service.AlumniService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/alumni")
@RequiredArgsConstructor
public class AlumniController {

    private final AlumniService alumniService;

    @PostMapping("/create-profile")
    public AlumniProfileResponse createProfile(@RequestBody AlumniProfileRequest request) {
        return alumniService.createProfile(request);
    }
}
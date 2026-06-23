package com.alumini.management.controller;

import com.alumini.management.dto.request.MentorshipRequest;
import com.alumini.management.dto.response.MentorshipResponse;
import com.alumini.management.service.MentorshipService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mentorship")
@RequiredArgsConstructor
public class MentorshipController {

    private final MentorshipService mentorshipService;

    @PostMapping("/request")
    public MentorshipResponse requestMentorship(@RequestBody MentorshipRequest request) {
        return mentorshipService.requestMentorship(request);
    }

    @PutMapping("/update-status/{id}")
    public MentorshipResponse updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        return mentorshipService.updateStatus(id, status);
    }
}
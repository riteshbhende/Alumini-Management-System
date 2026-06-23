package com.alumini.management.controller;

import com.alumini.management.dto.request.ReferralRequest;
import com.alumini.management.dto.response.ReferralResponse;
import com.alumini.management.service.ReferralService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/referrals")
@RequiredArgsConstructor
public class ReferralController {

    private final ReferralService referralService;

    @PostMapping("/create")
    public ReferralResponse createReferral(@RequestBody ReferralRequest request) {
        return referralService.createReferral(request);
    }

    @GetMapping("/all")
    public List<ReferralResponse> getAllReferrals() {
        return referralService.getAllReferrals();
    }

    @GetMapping("/student/{id}")
    public List<ReferralResponse> getStudentReferrals(@PathVariable Long id) {
        return referralService.getStudentReferrals(id);
    }
}
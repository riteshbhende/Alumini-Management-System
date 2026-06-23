package com.alumini.management.controller;

import com.alumini.management.dto.request.JobApplicationRequest;
import com.alumini.management.dto.response.JobApplicationResponse;
import com.alumini.management.service.JobApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/job-applications")
@RequiredArgsConstructor
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    @PostMapping("/apply")
    public JobApplicationResponse applyJob(@RequestBody JobApplicationRequest request) {
        return jobApplicationService.applyJob(request);
    }

    @GetMapping("/job/{jobId}")
    public List<JobApplicationResponse> getApplicants(@PathVariable Long jobId) {
        return jobApplicationService.getApplicantsByJob(jobId);
    }
}
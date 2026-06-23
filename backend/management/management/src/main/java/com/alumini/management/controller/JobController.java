package com.alumini.management.controller;

import com.alumini.management.dto.request.JobRequest;
import com.alumini.management.dto.response.JobResponse;
import com.alumini.management.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @PostMapping("/create")
    public JobResponse createJob(@RequestBody JobRequest request) {
        return jobService.createJob(request);
    }

    @GetMapping("/all")
    public List<JobResponse> getAllJobs() {
        return jobService.getAllJobs();
    }
}
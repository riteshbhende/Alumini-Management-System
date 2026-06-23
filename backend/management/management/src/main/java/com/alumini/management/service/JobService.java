package com.alumini.management.service;

import com.alumini.management.dto.request.JobRequest;
import com.alumini.management.dto.response.JobResponse;

import java.util.List;

public interface JobService {

    JobResponse createJob(JobRequest request);

    List<JobResponse> getAllJobs();
}
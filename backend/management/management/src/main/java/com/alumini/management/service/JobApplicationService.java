package com.alumini.management.service;

import com.alumini.management.dto.request.JobApplicationRequest;
import com.alumini.management.dto.response.JobApplicationResponse;

import java.util.List;

public interface JobApplicationService {

    JobApplicationResponse applyJob(JobApplicationRequest request);

    List<JobApplicationResponse> getApplicantsByJob(Long jobId);
}
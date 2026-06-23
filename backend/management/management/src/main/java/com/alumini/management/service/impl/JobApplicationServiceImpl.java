package com.alumini.management.service.impl;

import com.alumini.management.dto.request.JobApplicationRequest;
import com.alumini.management.dto.response.JobApplicationResponse;
import com.alumini.management.entity.Job;
import com.alumini.management.entity.JobApplication;
import com.alumini.management.entity.StudentProfile;
import com.alumini.management.repository.JobApplicationRepository;
import com.alumini.management.repository.JobRepository;
import com.alumini.management.repository.StudentRepository;
import com.alumini.management.service.JobApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobApplicationServiceImpl implements JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final JobRepository jobRepository;
    private final StudentRepository studentRepository;

    @Override
    public JobApplicationResponse applyJob(JobApplicationRequest request) {

        StudentProfile student = studentRepository.findById(request.getStudentProfileId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));

        JobApplication application = JobApplication.builder()
                .status("APPLIED")
                .studentProfile(student)
                .job(job)
                .build();

        JobApplication saved = jobApplicationRepository.save(application);

        return new JobApplicationResponse(
                saved.getId(),
                saved.getStatus(),
                saved.getStudentProfile().getId(),
                saved.getJob().getId()
        );
    }

    @Override
    public List<JobApplicationResponse> getApplicantsByJob(Long jobId) {

        return jobApplicationRepository.findByJobId(jobId)
                .stream()
                .map(app -> new JobApplicationResponse(
                        app.getId(),
                        app.getStatus(),
                        app.getStudentProfile().getId(),
                        app.getJob().getId()
                ))
                .collect(Collectors.toList());
    }
}
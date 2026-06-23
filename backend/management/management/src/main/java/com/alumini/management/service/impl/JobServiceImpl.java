package com.alumini.management.service.impl;

import com.alumini.management.dto.request.JobRequest;
import com.alumini.management.dto.response.JobResponse;
import com.alumini.management.entity.AlumniProfile;
import com.alumini.management.entity.Job;
import com.alumini.management.repository.AlumniRepository;
import com.alumini.management.repository.JobRepository;
import com.alumini.management.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final AlumniRepository alumniRepository;

    @Override
    public JobResponse createJob(JobRequest request) {

        AlumniProfile alumni = alumniRepository.findById(request.getAlumniId())
                .orElseThrow(() -> new RuntimeException("Alumni not found"));

        Job job = Job.builder()
                .title(request.getTitle())
                .company(request.getCompany())
                .location(request.getLocation())
                .description(request.getDescription())
                .skillsRequired(request.getSkillsRequired())
                .salary(request.getSalary())
                .alumniProfile(alumni)
                .build();

        Job saved = jobRepository.save(job);

        return new JobResponse(
                saved.getId(),
                saved.getTitle(),
                saved.getCompany(),
                saved.getLocation(),
                saved.getDescription(),
                saved.getSkillsRequired(),
                saved.getSalary()
        );
    }

    @Override
    public List<JobResponse> getAllJobs() {
        return jobRepository.findAll().stream()
                .map(job -> new JobResponse(
                        job.getId(),
                        job.getTitle(),
                        job.getCompany(),
                        job.getLocation(),
                        job.getDescription(),
                        job.getSkillsRequired(),
                        job.getSalary()
                ))
                .collect(Collectors.toList());
    }
}
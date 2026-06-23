package com.alumini.management.service.impl;

import com.alumini.management.dto.request.StudentProfileRequest;
import com.alumini.management.dto.response.StudentProfileResponse;
import com.alumini.management.entity.StudentProfile;
import com.alumini.management.entity.User;
import com.alumini.management.repository.StudentRepository;
import com.alumini.management.repository.UserRepository;
import com.alumini.management.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;

    @Override
    public StudentProfileResponse createProfile(StudentProfileRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        StudentProfile profile = StudentProfile.builder()
                .department(request.getDepartment())
                .graduationYear(request.getGraduationYear())
                .skills(request.getSkills())
                .projects(request.getProjects())
                .resumeUrl(request.getResumeUrl())
                .careerGoal(request.getCareerGoal())
                .user(user)
                .build();

        StudentProfile savedProfile = studentRepository.save(profile);

        return new StudentProfileResponse(
                savedProfile.getId(),
                savedProfile.getDepartment(),
                savedProfile.getGraduationYear(),
                savedProfile.getSkills(),
                savedProfile.getProjects(),
                savedProfile.getResumeUrl(),
                savedProfile.getCareerGoal()
        );
    }
}
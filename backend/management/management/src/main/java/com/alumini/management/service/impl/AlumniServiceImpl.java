package com.alumini.management.service.impl;

import com.alumini.management.dto.request.AlumniProfileRequest;
import com.alumini.management.dto.response.AlumniProfileResponse;
import com.alumini.management.entity.AlumniProfile;
import com.alumini.management.entity.User;
import com.alumini.management.repository.AlumniRepository;
import com.alumini.management.repository.UserRepository;
import com.alumini.management.service.AlumniService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AlumniServiceImpl implements AlumniService {

    private final AlumniRepository alumniRepository;
    private final UserRepository userRepository;

    @Override
    public AlumniProfileResponse createProfile(AlumniProfileRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        AlumniProfile profile = AlumniProfile.builder()
                .company(request.getCompany())
                .designation(request.getDesignation())
                .experienceYears(request.getExperienceYears())
                .linkedinUrl(request.getLinkedinUrl())
                .availableForMentorship(request.getAvailableForMentorship())
                .user(user)
                .build();

        AlumniProfile saved = alumniRepository.save(profile);

        return new AlumniProfileResponse(
                saved.getId(),
                saved.getCompany(),
                saved.getDesignation(),
                saved.getExperienceYears(),
                saved.getLinkedinUrl(),
                saved.getAvailableForMentorship()
        );
    }
}
package com.alumini.management.service.impl;

import com.alumini.management.dto.request.ReferralRequest;
import com.alumini.management.dto.response.ReferralResponse;
import com.alumini.management.entity.Referral;
import com.alumini.management.repository.ReferralRepository;
import com.alumini.management.service.ReferralService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReferralServiceImpl implements ReferralService {

    private final ReferralRepository referralRepository;

    @Override
    public ReferralResponse createReferral(ReferralRequest request) {

        Referral referral = Referral.builder()
                .studentProfileId(request.getStudentProfileId())
                .alumniProfileId(request.getAlumniProfileId())
                .company(request.getCompany())
                .jobRole(request.getJobRole())
                .status("PENDING")
                .build();

        Referral saved = referralRepository.save(referral);

        return ReferralResponse.builder()
                .id(saved.getId())
                .studentProfileId(saved.getStudentProfileId())
                .alumniProfileId(saved.getAlumniProfileId())
                .company(saved.getCompany())
                .jobRole(saved.getJobRole())
                .status(saved.getStatus())
                .build();
    }

    @Override
    public List<ReferralResponse> getAllReferrals() {
        return referralRepository.findAll()
                .stream()
                .map(referral -> ReferralResponse.builder()
                        .id(referral.getId())
                        .studentProfileId(referral.getStudentProfileId())
                        .alumniProfileId(referral.getAlumniProfileId())
                        .company(referral.getCompany())
                        .jobRole(referral.getJobRole())
                        .status(referral.getStatus())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public List<ReferralResponse> getStudentReferrals(Long studentId) {
        return referralRepository.findByStudentProfileId(studentId)
                .stream()
                .map(referral -> ReferralResponse.builder()
                        .id(referral.getId())
                        .studentProfileId(referral.getStudentProfileId())
                        .alumniProfileId(referral.getAlumniProfileId())
                        .company(referral.getCompany())
                        .jobRole(referral.getJobRole())
                        .status(referral.getStatus())
                        .build())
                .collect(Collectors.toList());
    }
}
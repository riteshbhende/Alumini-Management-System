package com.alumini.management.service;

import com.alumini.management.dto.request.ReferralRequest;
import com.alumini.management.dto.response.ReferralResponse;

import java.util.List;

public interface ReferralService {

    ReferralResponse createReferral(ReferralRequest request);

    List<ReferralResponse> getAllReferrals();

    List<ReferralResponse> getStudentReferrals(Long studentId);
}
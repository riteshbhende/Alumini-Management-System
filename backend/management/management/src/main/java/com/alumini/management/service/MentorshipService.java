package com.alumini.management.service;

import com.alumini.management.dto.request.MentorshipRequest;
import com.alumini.management.dto.response.MentorshipResponse;

public interface MentorshipService {

    MentorshipResponse requestMentorship(MentorshipRequest request);

    MentorshipResponse updateStatus(Long mentorshipId, String status);
}
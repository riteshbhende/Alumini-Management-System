package com.alumini.management.service;

import com.alumini.management.dto.request.AlumniProfileRequest;
import com.alumini.management.dto.response.AlumniProfileResponse;

public interface AlumniService {

    AlumniProfileResponse createProfile(AlumniProfileRequest request);
}
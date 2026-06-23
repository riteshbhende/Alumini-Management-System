package com.alumini.management.service;

import com.alumini.management.dto.request.StudentProfileRequest;
import com.alumini.management.dto.response.StudentProfileResponse;

public interface StudentService {

    StudentProfileResponse createProfile(StudentProfileRequest request);
}
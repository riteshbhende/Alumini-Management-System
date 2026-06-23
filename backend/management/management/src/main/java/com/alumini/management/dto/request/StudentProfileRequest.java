package com.alumini.management.dto.request;

import lombok.Data;

@Data
public class StudentProfileRequest {

    private String department;
    private Integer graduationYear;
    private String skills;
    private String projects;
    private String resumeUrl;
    private String careerGoal;
    private Long userId;
}
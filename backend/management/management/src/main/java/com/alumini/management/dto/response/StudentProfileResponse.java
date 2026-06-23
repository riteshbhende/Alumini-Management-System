package com.alumini.management.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class StudentProfileResponse {

    private Long id;
    private String department;
    private Integer graduationYear;
    private String skills;
    private String projects;
    private String resumeUrl;
    private String careerGoal;
}
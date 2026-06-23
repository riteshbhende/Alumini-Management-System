package com.alumini.management.dto.request;

import lombok.Data;

@Data
public class AlumniProfileRequest {

    private String company;
    private String designation;
    private Integer experienceYears;
    private String linkedinUrl;
    private Boolean availableForMentorship;
    private Long userId;
}
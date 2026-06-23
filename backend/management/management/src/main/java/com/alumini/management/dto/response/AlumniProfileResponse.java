package com.alumini.management.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AlumniProfileResponse {

    private Long id;
    private String company;
    private String designation;
    private Integer experienceYears;
    private String linkedinUrl;
    private Boolean availableForMentorship;
}
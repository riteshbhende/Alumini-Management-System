package com.alumini.management.dto.request;

import lombok.Data;

@Data
public class JobRequest {

    private String title;
    private String company;
    private String location;
    private String description;
    private String skillsRequired;
    private Double salary;
    private Long alumniId;
}
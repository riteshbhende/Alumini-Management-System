package com.alumini.management.dto.request;

import lombok.Data;

@Data
public class MentorshipRequest {

    private String topic;
    private String message;
    private Long studentProfileId;
    private Long alumniProfileId;
}
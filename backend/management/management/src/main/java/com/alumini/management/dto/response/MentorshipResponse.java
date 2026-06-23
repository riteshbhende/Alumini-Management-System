package com.alumini.management.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MentorshipResponse {

    private Long id;
    private String topic;
    private String message;
    private String status;
    private String meetingLink;
}
package com.alumini.management.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JobApplicationResponse {

    private Long id;
    private String status;
    private Long studentProfileId;
    private Long jobId;
}
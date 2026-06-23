package com.alumini.management.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ReferralRequest {

    private Long studentProfileId;
    private Long alumniProfileId;
    private String company;
    private String jobRole;
}
package com.alumini.management.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReferralResponse {

    private Long id;
    private Long studentProfileId;
    private Long alumniProfileId;
    private String company;
    private String jobRole;
    private String status;
}
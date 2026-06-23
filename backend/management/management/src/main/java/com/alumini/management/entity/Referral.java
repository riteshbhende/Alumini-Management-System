package com.alumini.management.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "referrals")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Referral {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentProfileId;
    private Long alumniProfileId;

    private String company;
    private String jobRole;

    private String status; // PENDING, ACCEPTED, REJECTED
}
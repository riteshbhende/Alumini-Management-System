package com.alumini.management.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "alumni_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AlumniProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String company;

    private String designation;

    private Integer experienceYears;

    private String linkedinUrl;

    private Boolean availableForMentorship;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}
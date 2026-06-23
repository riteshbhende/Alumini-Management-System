package com.alumini.management.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "jobs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String company;

    private String location;

    private String description;

    private String skillsRequired;

    private Double salary;

    @ManyToOne
    @JoinColumn(name = "alumni_id")
    private AlumniProfile alumniProfile;
}
package com.alumini.management.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "student_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String department;

    private Integer graduationYear;

    private String skills;

    private String projects;

    private String resumeUrl;

    private String careerGoal;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}
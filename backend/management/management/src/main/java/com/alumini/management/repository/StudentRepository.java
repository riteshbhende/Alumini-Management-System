package com.alumini.management.repository;

import com.alumini.management.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<StudentProfile, Long> {
}
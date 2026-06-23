package com.alumini.management.repository;

import com.alumini.management.entity.AlumniProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlumniRepository extends JpaRepository<AlumniProfile, Long> {
}
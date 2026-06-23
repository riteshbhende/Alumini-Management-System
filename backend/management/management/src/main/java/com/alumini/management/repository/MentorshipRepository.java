package com.alumini.management.repository;

import com.alumini.management.entity.Mentorship;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MentorshipRepository extends JpaRepository<Mentorship, Long> {
}
package com.alumini.management.repository;

import com.alumini.management.entity.Referral;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReferralRepository extends JpaRepository<Referral, Long> {

    List<Referral> findByStudentProfileId(Long studentProfileId);
}
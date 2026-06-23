package com.alumini.management.service.impl;

import com.alumini.management.dto.request.MentorshipRequest;
import com.alumini.management.dto.response.MentorshipResponse;
import com.alumini.management.entity.AlumniProfile;
import com.alumini.management.entity.Mentorship;
import com.alumini.management.entity.StudentProfile;
import com.alumini.management.repository.AlumniRepository;
import com.alumini.management.repository.MentorshipRepository;
import com.alumini.management.repository.StudentRepository;
import com.alumini.management.service.MentorshipService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MentorshipServiceImpl implements MentorshipService {

    private final MentorshipRepository mentorshipRepository;
    private final StudentRepository studentRepository;
    private final AlumniRepository alumniRepository;

    @Override
    public MentorshipResponse requestMentorship(MentorshipRequest request) {

        StudentProfile student = studentRepository.findById(request.getStudentProfileId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        AlumniProfile alumni = alumniRepository.findById(request.getAlumniProfileId())
                .orElseThrow(() -> new RuntimeException("Alumni not found"));

        Mentorship mentorship = Mentorship.builder()
                .topic(request.getTopic())
                .message(request.getMessage())
                .status("PENDING")
                .meetingLink(null)
                .studentProfile(student)
                .alumniProfile(alumni)
                .build();

        Mentorship saved = mentorshipRepository.save(mentorship);

        return new MentorshipResponse(
                saved.getId(),
                saved.getTopic(),
                saved.getMessage(),
                saved.getStatus(),
                saved.getMeetingLink()
        );
    }

    @Override
    public MentorshipResponse updateStatus(Long mentorshipId, String status) {

        Mentorship mentorship = mentorshipRepository.findById(mentorshipId)
                .orElseThrow(() -> new RuntimeException("Mentorship not found"));

        mentorship.setStatus(status);

        if (status.equals("ACCEPTED")) {
            mentorship.setMeetingLink("https://meet.google.com/demo-link");
        }

        Mentorship updated = mentorshipRepository.save(mentorship);

        return new MentorshipResponse(
                updated.getId(),
                updated.getTopic(),
                updated.getMessage(),
                updated.getStatus(),
                updated.getMeetingLink()
        );
    }
}
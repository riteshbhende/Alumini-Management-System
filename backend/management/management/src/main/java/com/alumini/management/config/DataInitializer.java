package com.alumini.management.config;

import com.alumini.management.entity.User;
import com.alumini.management.enums.Role;
import com.alumini.management.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Seed default Admin user if not exists
        if (!userRepository.existsByEmail("admin@university.edu")) {
            User admin = User.builder()
                    .name("Workspace Admin")
                    .email("admin@university.edu")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.ADMIN)
                    .isVerified(true)
                    .build();
            userRepository.save(admin);
            System.out.println("Seeded default admin user: admin@university.edu / password123");
        }

        // Seed default Alumni user if not exists
        if (!userRepository.existsByEmail("alumni@university.edu")) {
            User alumni = User.builder()
                    .name("Alumni Graduate")
                    .email("alumni@university.edu")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.ALUMNI)
                    .isVerified(true)
                    .build();
            userRepository.save(alumni);
            System.out.println("Seeded default alumni user: alumni@university.edu / password123");
        }

        // Seed default Student user if not exists
        if (!userRepository.existsByEmail("student@university.edu")) {
            User student = User.builder()
                    .name("Student Peer")
                    .email("student@university.edu")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.STUDENT)
                    .isVerified(true)
                    .build();
            userRepository.save(student);
            System.out.println("Seeded default student user: student@university.edu / password123");
        }
    }
}

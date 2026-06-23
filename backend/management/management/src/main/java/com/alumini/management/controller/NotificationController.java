package com.alumini.management.controller;

import com.alumini.management.dto.request.NotificationRequest;
import com.alumini.management.dto.response.NotificationResponse;
import com.alumini.management.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @PostMapping("/send")
    public NotificationResponse sendNotification(@RequestBody NotificationRequest request) {
        return notificationService.sendNotification(request);
    }

    @GetMapping("/user/{id}")
    public List<NotificationResponse> getUserNotifications(@PathVariable Long id) {
        return notificationService.getUserNotifications(id);
    }

    @PutMapping("/read/{id}")
    public NotificationResponse markAsRead(@PathVariable Long id) {
        return notificationService.markAsRead(id);
    }
}
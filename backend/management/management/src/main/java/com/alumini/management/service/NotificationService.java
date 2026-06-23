package com.alumini.management.service;

import com.alumini.management.dto.request.NotificationRequest;
import com.alumini.management.dto.response.NotificationResponse;

import java.util.List;

public interface NotificationService {

    NotificationResponse sendNotification(NotificationRequest request);

    List<NotificationResponse> getUserNotifications(Long userId);

    NotificationResponse markAsRead(Long id);
}
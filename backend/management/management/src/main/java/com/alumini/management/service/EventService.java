package com.alumini.management.service;

import com.alumini.management.dto.request.EventRequest;
import com.alumini.management.dto.response.EventResponse;

import java.util.List;

public interface EventService {

    EventResponse createEvent(EventRequest request);

    List<EventResponse> getAllEvents();
}
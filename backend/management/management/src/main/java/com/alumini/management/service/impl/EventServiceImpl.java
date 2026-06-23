package com.alumini.management.service.impl;

import com.alumini.management.dto.request.EventRequest;
import com.alumini.management.dto.response.EventResponse;
import com.alumini.management.entity.Event;
import com.alumini.management.repository.EventRepository;
import com.alumini.management.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;

    @Override
    public EventResponse createEvent(EventRequest request) {

        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .eventDate(request.getEventDate())
                .organizer(request.getOrganizer())
                .build();

        Event saved = eventRepository.save(event);

        return EventResponse.builder()
                .id(saved.getId())
                .title(saved.getTitle())
                .description(saved.getDescription())
                .location(saved.getLocation())
                .eventDate(saved.getEventDate())
                .organizer(saved.getOrganizer())
                .build();
    }

    @Override
    public List<EventResponse> getAllEvents() {

        return eventRepository.findAll()
                .stream()
                .map(event -> EventResponse.builder()
                        .id(event.getId())
                        .title(event.getTitle())
                        .description(event.getDescription())
                        .location(event.getLocation())
                        .eventDate(event.getEventDate())
                        .organizer(event.getOrganizer())
                        .build())
                .collect(Collectors.toList());
    }
}
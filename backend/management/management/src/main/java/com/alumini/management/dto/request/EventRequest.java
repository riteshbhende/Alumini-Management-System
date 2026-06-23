package com.alumini.management.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EventRequest {

    private String title;
    private String description;
    private String location;
    private String eventDate;
    private String organizer;
}
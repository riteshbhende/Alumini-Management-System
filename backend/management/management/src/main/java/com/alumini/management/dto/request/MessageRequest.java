package com.alumini.management.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MessageRequest {

    private Long senderId;
    private Long receiverId;
    private String content;
}
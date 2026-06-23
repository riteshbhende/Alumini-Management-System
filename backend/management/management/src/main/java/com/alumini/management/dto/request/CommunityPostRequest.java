package com.alumini.management.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CommunityPostRequest {

    private Long userId;
    private String title;
    private String content;
}
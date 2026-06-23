package com.alumini.management.controller;

import com.alumini.management.dto.request.CommentRequest;
import com.alumini.management.dto.request.CommunityPostRequest;
import com.alumini.management.dto.response.CommentResponse;
import com.alumini.management.dto.response.CommunityPostResponse;
import com.alumini.management.service.CommunityService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/community")
@RequiredArgsConstructor
public class CommunityController {

    private final CommunityService communityService;

    @PostMapping("/create")
    public CommunityPostResponse createPost(@RequestBody CommunityPostRequest request) {
        return communityService.createPost(request);
    }

    @PostMapping("/comment")
    public CommentResponse addComment(@RequestBody CommentRequest request) {
        return communityService.addComment(request);
    }

    @GetMapping("/all")
    public List<CommunityPostResponse> getAllPosts() {
        return communityService.getAllPosts();
    }

    @GetMapping("/comments/{postId}")
    public List<CommentResponse> getComments(@PathVariable Long postId) {
        return communityService.getComments(postId);
    }
}
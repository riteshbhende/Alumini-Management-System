package com.alumini.management.service;

import com.alumini.management.dto.request.CommentRequest;
import com.alumini.management.dto.request.CommunityPostRequest;
import com.alumini.management.dto.response.CommentResponse;
import com.alumini.management.dto.response.CommunityPostResponse;

import java.util.List;

public interface CommunityService {

    CommunityPostResponse createPost(CommunityPostRequest request);

    CommentResponse addComment(CommentRequest request);

    List<CommunityPostResponse> getAllPosts();

    List<CommentResponse> getComments(Long postId);
}
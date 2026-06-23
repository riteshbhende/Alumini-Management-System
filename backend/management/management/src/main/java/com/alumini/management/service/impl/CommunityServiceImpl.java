package com.alumini.management.service.impl;

import com.alumini.management.dto.request.CommentRequest;
import com.alumini.management.dto.request.CommunityPostRequest;
import com.alumini.management.dto.response.CommentResponse;
import com.alumini.management.dto.response.CommunityPostResponse;
import com.alumini.management.entity.Comment;
import com.alumini.management.entity.CommunityPost;
import com.alumini.management.repository.CommentRepository;
import com.alumini.management.repository.CommunityPostRepository;
import com.alumini.management.service.CommunityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CommunityServiceImpl implements CommunityService {

    private final CommunityPostRepository postRepository;
    private final CommentRepository commentRepository;

    @Override
    public CommunityPostResponse createPost(CommunityPostRequest request) {
        CommunityPost post = CommunityPost.builder()
                .userId(request.getUserId())
                .title(request.getTitle())
                .content(request.getContent())
                .build();

        CommunityPost saved = postRepository.save(post);

        return CommunityPostResponse.builder()
                .id(saved.getId())
                .userId(saved.getUserId())
                .title(saved.getTitle())
                .content(saved.getContent())
                .build();
    }

    @Override
    public CommentResponse addComment(CommentRequest request) {
        Comment comment = Comment.builder()
                .postId(request.getPostId())
                .userId(request.getUserId())
                .comment(request.getComment())
                .build();

        Comment saved = commentRepository.save(comment);

        return CommentResponse.builder()
                .id(saved.getId())
                .postId(saved.getPostId())
                .userId(saved.getUserId())
                .comment(saved.getComment())
                .build();
    }

    @Override
    public List<CommunityPostResponse> getAllPosts() {
        return postRepository.findAll()
                .stream()
                .map(post -> CommunityPostResponse.builder()
                        .id(post.getId())
                        .userId(post.getUserId())
                        .title(post.getTitle())
                        .content(post.getContent())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public List<CommentResponse> getComments(Long postId) {
        return commentRepository.findByPostId(postId)
                .stream()
                .map(comment -> CommentResponse.builder()
                        .id(comment.getId())
                        .postId(comment.getPostId())
                        .userId(comment.getUserId())
                        .comment(comment.getComment())
                        .build())
                .collect(Collectors.toList());
    }
}
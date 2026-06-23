package com.alumini.management.service;

import com.alumini.management.dto.request.MessageRequest;
import com.alumini.management.dto.response.MessageResponse;

import java.util.List;

public interface ChatService {

    MessageResponse sendMessage(MessageRequest request);

    List<MessageResponse> getConversation(Long senderId, Long receiverId);
}
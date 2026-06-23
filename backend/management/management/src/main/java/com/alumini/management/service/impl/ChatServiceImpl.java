package com.alumini.management.service.impl;

import com.alumini.management.dto.request.MessageRequest;
import com.alumini.management.dto.response.MessageResponse;
import com.alumini.management.entity.Message;
import com.alumini.management.repository.MessageRepository;
import com.alumini.management.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatServiceImpl implements ChatService {

    private final MessageRepository messageRepository;

    @Override
    public MessageResponse sendMessage(MessageRequest request) {

        Message message = Message.builder()
                .senderId(request.getSenderId())
                .receiverId(request.getReceiverId())
                .content(request.getContent())
                .build();

        Message saved = messageRepository.save(message);

        return MessageResponse.builder()
                .id(saved.getId())
                .senderId(saved.getSenderId())
                .receiverId(saved.getReceiverId())
                .content(saved.getContent())
                .build();
    }

    @Override
    public List<MessageResponse> getConversation(Long senderId, Long receiverId) {

        List<Message> sentMessages =
                messageRepository.findBySenderIdAndReceiverId(senderId, receiverId);

        List<Message> receivedMessages =
                messageRepository.findByReceiverIdAndSenderId(senderId, receiverId);

        List<Message> allMessages = new ArrayList<>();
        allMessages.addAll(sentMessages);
        allMessages.addAll(receivedMessages);

        return allMessages.stream()
                .map(message -> MessageResponse.builder()
                        .id(message.getId())
                        .senderId(message.getSenderId())
                        .receiverId(message.getReceiverId())
                        .content(message.getContent())
                        .build())
                .toList();
    }
}
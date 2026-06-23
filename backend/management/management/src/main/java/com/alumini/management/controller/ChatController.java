package com.alumini.management.controller;

import com.alumini.management.dto.request.MessageRequest;
import com.alumini.management.dto.response.MessageResponse;
import com.alumini.management.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @PostMapping("/send")
    public MessageResponse sendMessage(@RequestBody MessageRequest request) {
        return chatService.sendMessage(request);
    }

    @GetMapping("/{senderId}/{receiverId}")
    public List<MessageResponse> getConversation(
            @PathVariable Long senderId,
            @PathVariable Long receiverId) {

        return chatService.getConversation(senderId, receiverId);
    }
}
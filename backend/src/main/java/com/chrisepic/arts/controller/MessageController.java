package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.dto.MessageDTO;
import com.chrisepic.arts.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/messages")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MessageController {

    private final MessageService messageService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<MessageDTO>>> getUserMessages(
            @RequestParam String userId) {
        List<MessageDTO> messages = messageService.getUserMessages(userId);
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @GetMapping("/conversation")
    public ResponseEntity<ApiResponse<List<MessageDTO>>> getConversation(
            @RequestParam String user1Id,
            @RequestParam String user2Id) {
        List<MessageDTO> messages = messageService.getConversation(user1Id, user2Id);
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @GetMapping("/unread")
    public ResponseEntity<ApiResponse<List<MessageDTO>>> getUnreadMessages(
            @RequestParam String userId) {
        List<MessageDTO> messages = messageService.getUnreadMessages(userId);
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @GetMapping("/unread-count")
    public ResponseEntity<ApiResponse<Long>> getUnreadCount(
            @RequestParam String userId) {
        long count = messageService.getUnreadCount(userId);
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<MessageDTO>> sendMessage(
            @RequestBody MessageRequest request) {
        MessageDTO message = messageService.sendMessage(
                request.getSenderId(),
                request.getReceiverId(),
                request.getContent(),
                request.getCommissionId(),
                request.getArtworkId()
        );
        return ResponseEntity.ok(ApiResponse.success("Message sent successfully", message));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<ApiResponse<Void>> markAsRead(
            @PathVariable Long id,
            @RequestParam String userId) {
        messageService.markAsRead(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Message marked as read", null));
    }

    // Request DTO
    static class MessageRequest {
        private String senderId;
        private String receiverId;
        private Long commissionId;
        private Long artworkId;
        private String content;

        public String getSenderId() { return senderId; }
        public void setSenderId(String senderId) { this.senderId = senderId; }
        public String getReceiverId() { return receiverId; }
        public void setReceiverId(String receiverId) { this.receiverId = receiverId; }
        public Long getCommissionId() { return commissionId; }
        public void setCommissionId(Long commissionId) { this.commissionId = commissionId; }
        public Long getArtworkId() { return artworkId; }
        public void setArtworkId(Long artworkId) { this.artworkId = artworkId; }
        public String getContent() { return content; }
        public void setContent(String content) { this.content = content; }
    }
}

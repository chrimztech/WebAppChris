package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Message;
import com.chrisepic.arts.repository.MessageRepository;
import com.chrisepic.arts.repository.UserRepository;
import com.chrisepic.arts.dto.MessageDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    public MessageDTO sendMessage(String senderId, String receiverId, String content, Long commissionId, Long artworkId) {
        Message message = new Message();
        message.setSenderId(senderId);
        message.setReceiverId(receiverId);
        message.setContent(content);
        message.setCommissionId(commissionId);
        message.setArtworkId(artworkId);
        message.setIsRead(false);
        message.setCreatedAt(LocalDateTime.now());

        Message saved = messageRepository.save(message);
        return convertToDTO(saved);
    }

    @Transactional(readOnly = true)
    public List<MessageDTO> getConversation(String user1Id, String user2Id) {
        return messageRepository.findBySenderIdAndReceiverIdOrderByCreatedAtDesc(user1Id, user2Id).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<MessageDTO> getUserMessages(String userId) {
        return messageRepository.findByUser(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<MessageDTO> getUnreadMessages(String userId) {
        return messageRepository.findUnreadByReceiver(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public void markAsRead(Long messageId, String userId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));
        if (!message.getReceiverId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }
        message.markAsRead();
        messageRepository.save(message);
    }

    public long getUnreadCount(String userId) {
        return messageRepository.findUnreadByReceiver(userId).size();
    }

    private MessageDTO convertToDTO(Message message) {
        String senderName = getUserFullName(message.getSenderId());
        String receiverName = getUserFullName(message.getReceiverId());

        return MessageDTO.builder()
                .id(message.getId())
                .senderId(message.getSenderId())
                .senderName(senderName)
                .receiverId(message.getReceiverId())
                .receiverName(receiverName)
                .commissionId(message.getCommissionId())
                .artworkId(message.getArtworkId())
                .content(message.getContent())
                .isRead(message.getIsRead())
                .readAt(message.getReadAt())
                .createdAt(message.getCreatedAt())
                .build();
    }

    private String getUserFullName(String userId) {
        return userRepository.findById(Long.parseLong(userId))
                .map(user -> user.getFirstName() + " " + user.getLastName())
                .orElse("Unknown User");
    }
}

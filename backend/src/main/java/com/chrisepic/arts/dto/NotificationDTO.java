package com.chrisepic.arts.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationDTO {
    private Long id;
    private String userId;
    private String title;
    private String message;
    private String notificationType;
    private Boolean isRead;
    private String actionUrl;
    private LocalDateTime createdAt;
}

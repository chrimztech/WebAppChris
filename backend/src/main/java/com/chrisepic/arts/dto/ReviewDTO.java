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
public class ReviewDTO {
    private Long id;
    private String userId;
    private String userName;
    private String userAvatar;
    private String artistId;
    private String artistName;
    private Long artworkId;
    private String artworkTitle;
    private Long commissionId;
    private Integer rating;
    private String comment;
    private Boolean isVerified;
    private LocalDateTime createdAt;
}

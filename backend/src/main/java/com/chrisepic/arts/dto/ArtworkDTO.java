package com.chrisepic.arts.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ArtworkDTO {
    private Long id;
    private String title;
    private String description;
    private BigDecimal price;
    private String category;
    private String imageUrl;
    private String artistId;
    private String artistName;
    private Integer views;
    private Integer likes;
    private Integer sales;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

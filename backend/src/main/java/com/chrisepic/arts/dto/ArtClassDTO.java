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
public class ArtClassDTO {
    private Long id;
    private String title;
    private String description;
    private String instructorId;
    private BigDecimal price;
    private Integer capacity;
    private Integer enrolled;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private String category;
    private String level;
    private String schedule;
    private String imageUrl;
    private LocalDateTime createdAt;
}

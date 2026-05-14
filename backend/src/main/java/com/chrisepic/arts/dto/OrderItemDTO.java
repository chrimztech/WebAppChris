package com.chrisepic.arts.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemDTO {
    private Long id;
    private Long artworkId;
    private String artworkTitle;
    private String artworkImageUrl;
    private String artistId;
    private Integer quantity;
    private BigDecimal price;
    private BigDecimal subtotal;
}

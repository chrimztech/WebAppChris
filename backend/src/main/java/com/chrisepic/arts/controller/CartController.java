package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.dto.CartItemDTO;
import com.chrisepic.arts.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/cart")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CartItemDTO>>> getCart(
            @RequestParam String userId) {
        List<CartItemDTO> items = cartService.getCartItems(userId);
        return ResponseEntity.ok(ApiResponse.success(items));
    }

    @GetMapping("/total")
    public ResponseEntity<ApiResponse<BigDecimal>> getCartTotal(
            @RequestParam String userId) {
        BigDecimal total = cartService.getCartTotal(userId);
        return ResponseEntity.ok(ApiResponse.success(total));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CartItemDTO>> addToCart(
            @RequestBody CartRequest request) {
        CartItemDTO item = cartService.addToCart(request.getUserId(), request.getArtworkId());
        return ResponseEntity.ok(ApiResponse.success("Added to cart", item));
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> removeFromCart(
            @RequestParam String userId,
            @RequestParam Long artworkId) {
        cartService.removeFromCart(userId, artworkId);
        return ResponseEntity.ok(ApiResponse.success("Removed from cart", null));
    }

    @PutMapping("/quantity")
    public ResponseEntity<ApiResponse<CartItemDTO>> updateQuantity(
            @RequestBody UpdateQuantityRequest request) {
        CartItemDTO item = cartService.updateQuantity(request.getUserId(), request.getArtworkId(), request.getQuantity());
        return ResponseEntity.ok(ApiResponse.success("Quantity updated", item));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<ApiResponse<Void>> clearCart(
            @RequestParam String userId) {
        cartService.clearCart(userId);
        return ResponseEntity.ok(ApiResponse.success("Cart cleared", null));
    }

    // Request DTOs
    static class CartRequest {
        private String userId;
        private Long artworkId;

        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public Long getArtworkId() { return artworkId; }
        public void setArtworkId(Long artworkId) { this.artworkId = artworkId; }
    }

    static class UpdateQuantityRequest {
        private String userId;
        private Long artworkId;
        private Integer quantity;

        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public Long getArtworkId() { return artworkId; }
        public void setArtworkId(Long artworkId) { this.artworkId = artworkId; }
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }
}

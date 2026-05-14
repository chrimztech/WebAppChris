package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.dto.FavoriteDTO;
import com.chrisepic.arts.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/favorites")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class FavoriteController {

    private final FavoriteService favoriteService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<FavoriteDTO>>> getUserFavorites(
            @RequestParam String userId) {
        List<FavoriteDTO> favorites = favoriteService.getUserFavorites(userId);
        return ResponseEntity.ok(ApiResponse.success(favorites));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<FavoriteDTO>> addFavorite(
            @RequestBody FavoriteRequest request) {
        FavoriteDTO favorite = favoriteService.addFavorite(request.getUserId(), request.getArtworkId());
        return ResponseEntity.ok(ApiResponse.success("Added to favorites", favorite));
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> removeFavorite(
            @RequestParam String userId,
            @RequestParam Long artworkId) {
        favoriteService.removeFavorite(userId, artworkId);
        return ResponseEntity.ok(ApiResponse.success("Removed from favorites", null));
    }

    @GetMapping("/check")
    public ResponseEntity<ApiResponse<Boolean>> isFavorited(
            @RequestParam String userId,
            @RequestParam Long artworkId) {
        boolean favorited = favoriteService.isFavorited(userId, artworkId);
        return ResponseEntity.ok(ApiResponse.success(favorited));
    }

    // Request DTO
    static class FavoriteRequest {
        private String userId;
        private Long artworkId;

        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public Long getArtworkId() { return artworkId; }
        public void setArtworkId(Long artworkId) { this.artworkId = artworkId; }
    }
}

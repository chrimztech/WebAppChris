package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.dto.ReviewDTO;
import com.chrisepic.arts.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reviews")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/artwork")
    public ResponseEntity<ApiResponse<ReviewDTO>> createArtworkReview(
            @RequestBody ReviewRequest request) {
        ReviewDTO review = reviewService.createReview(
                request.getUserId(),
                request.getArtistId(),
                request.getArtworkId(),
                request.getRating(),
                request.getComment()
        );
        return ResponseEntity.ok(ApiResponse.success("Review submitted successfully", review));
    }

    @PostMapping("/commission")
    public ResponseEntity<ApiResponse<ReviewDTO>> createCommissionReview(
            @RequestBody CommissionReviewRequest request) {
        ReviewDTO review = reviewService.createCommissionReview(
                request.getUserId(),
                request.getCommissionId(),
                request.getRating(),
                request.getComment()
        );
        return ResponseEntity.ok(ApiResponse.success("Review submitted successfully", review));
    }

    @GetMapping("/artist/{artistId}")
    public ResponseEntity<ApiResponse<List<ReviewDTO>>> getArtistReviews(
            @PathVariable String artistId) {
        List<ReviewDTO> reviews = reviewService.getArtistReviews(artistId);
        return ResponseEntity.ok(ApiResponse.success(reviews));
    }

    @GetMapping("/artist/{artistId}/rating")
    public ResponseEntity<ApiResponse<Double>> getArtistAverageRating(
            @PathVariable String artistId) {
        Double rating = reviewService.getAverageRating(artistId);
        return ResponseEntity.ok(ApiResponse.success(rating != null ? rating : 0.0));
    }

    @GetMapping("/artist/{artistId}/count")
    public ResponseEntity<ApiResponse<Long>> getArtistReviewCount(
            @PathVariable String artistId) {
        Long count = reviewService.getReviewCount(artistId);
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    // Request DTOs
    static class ReviewRequest {
        private String userId;
        private String artistId;
        private Long artworkId;
        private Integer rating;
        private String comment;

        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getArtistId() { return artistId; }
        public void setArtistId(String artistId) { this.artistId = artistId; }
        public Long getArtworkId() { return artworkId; }
        public void setArtworkId(Long artworkId) { this.artworkId = artworkId; }
        public Integer getRating() { return rating; }
        public void setRating(Integer rating) { this.rating = rating; }
        public String getComment() { return comment; }
        public void setComment(String comment) { this.comment = comment; }
    }

    static class CommissionReviewRequest {
        private String userId;
        private Long commissionId;
        private Integer rating;
        private String comment;

        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public Long getCommissionId() { return commissionId; }
        public void setCommissionId(Long commissionId) { this.commissionId = commissionId; }
        public Integer getRating() { return rating; }
        public void setRating(Integer rating) { this.rating = rating; }
        public String getComment() { return comment; }
        public void setComment(String comment) { this.comment = comment; }
    }
}

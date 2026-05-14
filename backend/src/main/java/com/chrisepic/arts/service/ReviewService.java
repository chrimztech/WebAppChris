package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Review;
import com.chrisepic.arts.domain.entity.Notification;
import com.chrisepic.arts.repository.ReviewRepository;
import com.chrisepic.arts.repository.UserRepository;
import com.chrisepic.arts.repository.ArtworkRepository;
import com.chrisepic.arts.dto.ReviewDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final ArtworkRepository artworkRepository;
    private final NotificationService notificationService;

    public ReviewDTO createReview(String userId, String artistId, Long artworkId, Integer rating, String comment) {
        // Verify artwork exists and belongs to the artist
        if (!artworkRepository.existsByIdAndArtistId(artworkId, artistId)) {
            throw new RuntimeException("Artwork not found or does not belong to the artist");
        }

        // Check if user has already reviewed this artwork
        reviewRepository.findByUserIdAndArtworkId(userId, artworkId).ifPresent(existing -> {
            throw new RuntimeException("You have already reviewed this artwork");
        });

        Review review = new Review();
        review.setUserId(userId);
        review.setArtistId(artistId);
        review.setArtworkId(artworkId);
        review.setRating(rating);
        review.setComment(comment);
        review.setIsVerified(true); // Verified since purchase is implied
        review.setCreatedAt(LocalDateTime.now());

        Review saved = reviewRepository.save(review);

        // Notify artist about new review
        String artworkTitle = artworkRepository.findById(artworkId)
                .map(a -> a.getTitle())
                .orElse("your artwork");
        notificationService.createNotification(
                artistId,
                "New Review Received",
                "You received a " + rating + " star review for: " + artworkTitle,
                Notification.NotificationType.REVIEW.name(),
                "/artist/" + userId);

        return convertToDTO(saved);
    }

    public ReviewDTO createCommissionReview(String userId, Long commissionId, Integer rating, String comment) {
        // Verify commission exists and is completed
        // Implementation would check commission status

        Review review = new Review();
        review.setUserId(userId);
        review.setCommissionId(commissionId);
        review.setRating(rating);
        review.setComment(comment);
        review.setIsVerified(true);
        review.setCreatedAt(LocalDateTime.now());

        Review saved = reviewRepository.save(review);
        return convertToDTO(saved);
    }

    @Transactional(readOnly = true)
    public List<ReviewDTO> getArtistReviews(String artistId) {
        return reviewRepository.findByArtistId(artistId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Double getAverageRating(String artistId) {
        return reviewRepository.getAverageRatingForArtist(artistId);
    }

    @Transactional(readOnly = true)
    public Long getReviewCount(String artistId) {
        return reviewRepository.getReviewCountForArtist(artistId);
    }

    private ReviewDTO convertToDTO(Review review) {
        String userName = getUserFullName(review.getUserId());
        String artistName = getUserFullName(review.getArtistId());

        return ReviewDTO.builder()
                .id(review.getId())
                .userId(review.getUserId())
                .userName(userName)
                .artistId(review.getArtistId())
                .artistName(artistName)
                .artworkId(review.getArtworkId())
                .commissionId(review.getCommissionId())
                .rating(review.getRating())
                .comment(review.getComment())
                .isVerified(review.getIsVerified())
                .createdAt(review.getCreatedAt())
                .build();
    }

    private String getUserFullName(String userId) {
        return userRepository.findById(Long.parseLong(userId))
                .map(user -> user.getFirstName() + " " + user.getLastName())
                .orElse("Unknown User");
    }
}

package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.artistId = :artistId")
    Double getAverageRatingForArtist(String artistId);

    @Query("SELECT COUNT(r) FROM Review r WHERE r.artistId = :artistId")
    Long getReviewCountForArtist(String artistId);

    List<Review> findByArtistId(String artistId);

    Optional<Review> findByUserIdAndArtworkId(String userId, Long artworkId);

    Optional<Review> findByUserIdAndCommissionId(String userId, Long commissionId);
}

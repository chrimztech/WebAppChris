package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    @Query("SELECT f FROM Favorite f WHERE f.userId = :userId")
    List<Favorite> findByUserId(String userId);

    Optional<Favorite> findByUserIdAndArtworkId(String userId, Long artworkId);

    boolean existsByUserIdAndArtworkId(String userId, Long artworkId);

    @Query("SELECT COUNT(f) FROM Favorite f WHERE f.artworkId = :artworkId")
    Long countByArtworkId(Long artworkId);
}

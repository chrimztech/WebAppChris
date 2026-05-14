package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<CartItem, Long> {

    @Query("SELECT c FROM CartItem c WHERE c.userId = :userId")
    List<CartItem> findByUserId(String userId);

    Optional<CartItem> findByUserIdAndArtworkId(String userId, Long artworkId);

    void deleteByUserId(String userId);

    void deleteByUserIdAndArtworkId(String userId, Long artworkId);

    boolean existsByUserIdAndArtworkId(String userId, Long artworkId);
}

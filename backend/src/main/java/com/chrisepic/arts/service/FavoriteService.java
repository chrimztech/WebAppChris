package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Favorite;
import com.chrisepic.arts.repository.FavoriteRepository;
import com.chrisepic.arts.repository.ArtworkRepository;
import com.chrisepic.arts.dto.FavoriteDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final ArtworkRepository artworkRepository;

    public FavoriteDTO addFavorite(String userId, Long artworkId) {
        // Check if artwork exists
        if (!artworkRepository.existsById(artworkId)) {
            throw new RuntimeException("Artwork not found");
        }

        // Check if already favorited
        if (favoriteRepository.existsByUserIdAndArtworkId(userId, artworkId)) {
            throw new RuntimeException("Already in favorites");
        }

        Favorite favorite = new Favorite();
        favorite.setUserId(userId);
        favorite.setArtworkId(artworkId);
        favorite.setCreatedAt(LocalDateTime.now());

        Favorite saved = favoriteRepository.save(favorite);
        return convertToDTO(saved);
    }

    public void removeFavorite(String userId, Long artworkId) {
        favoriteRepository.findByUserIdAndArtworkId(userId, artworkId)
                .ifPresent(favoriteRepository::delete);
    }

    @Transactional(readOnly = true)
    public List<FavoriteDTO> getUserFavorites(String userId) {
        return favoriteRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public boolean isFavorited(String userId, Long artworkId) {
        return favoriteRepository.existsByUserIdAndArtworkId(userId, artworkId);
    }

    private FavoriteDTO convertToDTO(Favorite favorite) {
        String artworkTitle = artworkRepository.findById(favorite.getArtworkId())
                .map(a -> a.getTitle())
                .orElse("Unknown Artwork");
        String artworkImage = artworkRepository.findById(favorite.getArtworkId())
                .map(a -> a.getImageUrl())
                .orElse("");

        return FavoriteDTO.builder()
                .id(favorite.getId())
                .userId(favorite.getUserId())
                .artworkId(favorite.getArtworkId())
                .artworkTitle(artworkTitle)
                .artworkImageUrl(artworkImage)
                .createdAt(favorite.getCreatedAt())
                .build();
    }
}

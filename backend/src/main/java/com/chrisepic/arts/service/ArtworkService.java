package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Artwork;
import com.chrisepic.arts.repository.ArtworkRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class ArtworkService {

    private final ArtworkRepository artworkRepository;
    private final S3StorageService storageService;

    @Value("${app.upload.directory:./uploads}")
    private String uploadDirectory;

    @Transactional
    public Artwork uploadArtwork(String title, String description, BigDecimal price,
                                 String category, String artistId, MultipartFile imageFile) {

        String imageUrl;
        String fileKey = null;

        try {
            // Try S3 first
            imageUrl = storageService.uploadFile(imageFile);
        } catch (Exception e) {
            log.warn("S3 upload failed, falling back to local storage: {}", e.getMessage());
            // Fall back to local file system storage
            imageUrl = saveFileLocally(imageFile);
        }

        Artwork artwork = new Artwork();
        artwork.setTitle(title);
        artwork.setDescription(description);
        artwork.setPrice(price);
        artwork.setCategory(category);
        artwork.setArtistId(artistId);
        artwork.setImageUrl(imageUrl);
        artwork.setViews(0);
        artwork.setLikes(0);
        artwork.setSales(0);

        return artworkRepository.save(artwork);
    }

    private String saveFileLocally(MultipartFile file) {
        try {
            Path uploadPath = Paths.get(uploadDirectory);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String originalFilename = file.getOriginalFilename();
            String extension = (originalFilename != null && originalFilename.contains("."))
                    ? originalFilename.substring(originalFilename.lastIndexOf("."))
                    : ".jpg";

            String filename = UUID.randomUUID().toString() + extension;
            Path filePath = uploadPath.resolve(filename);
            Files.copy(file.getInputStream(), filePath);

            return "/uploads/" + filename;
        } catch (IOException e) {
            log.error("Failed to save file locally", e);
            return "/uploads/placeholder.jpg";
        }
    }

    @Transactional(readOnly = true)
    public Page<Artwork> getAllArtworks(String category, String artistId, String search,
                                        int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findByFilters(category, artistId, search, pageable);
    }

    @Transactional(readOnly = true)
    public Optional<Artwork> getArtworkById(Long id) {
        return artworkRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Artwork> getArtworksByArtist(String artistId) {
        return artworkRepository.findByArtistId(artistId);
    }

    @Transactional
    public Artwork updateArtwork(Long id, String title, String description, BigDecimal price, String category) {
        return artworkRepository.findById(id).map(artwork -> {
            if (title != null) artwork.setTitle(title);
            if (description != null) artwork.setDescription(description);
            if (price != null) artwork.setPrice(price);
            if (category != null) artwork.setCategory(category);
            return artworkRepository.save(artwork);
        }).orElseThrow(() -> new RuntimeException("Artwork not found: " + id));
    }

    @Transactional
    public void deleteArtwork(Long id) {
        artworkRepository.deleteById(id);
    }

    @Transactional
    public Artwork incrementViews(Long id) {
        return artworkRepository.findById(id).map(artwork -> {
            artwork.setViews(artwork.getViews() + 1);
            return artworkRepository.save(artwork);
        }).orElseThrow(() -> new RuntimeException("Artwork not found: " + id));
    }

    @Transactional
    public Artwork toggleLike(Long id) {
        return artworkRepository.findById(id).map(artwork -> {
            artwork.setLikes(artwork.getLikes() + 1);
            return artworkRepository.save(artwork);
        }).orElseThrow(() -> new RuntimeException("Artwork not found: " + id));
    }
}

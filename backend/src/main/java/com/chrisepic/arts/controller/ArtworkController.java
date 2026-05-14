package com.chrisepic.arts.controller;

import com.chrisepic.arts.domain.entity.Artwork;
import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.service.ArtworkService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/artworks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ArtworkController {

    private final ArtworkService artworkService;

    /** GET /api/v1/artworks?category=&artistId=&search=&page=0&size=20 */
    @GetMapping
    public ResponseEntity<ApiResponse<Page<Artwork>>> getAllArtworks(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String artistId,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        Page<Artwork> artworks = artworkService.getAllArtworks(category, artistId, search, page, size);
        return ResponseEntity.ok(ApiResponse.success(artworks));
    }

    /** GET /api/v1/artworks/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Artwork>> getArtworkById(@PathVariable Long id) {
        return artworkService.getArtworkById(id)
                .map(artwork -> ResponseEntity.ok(ApiResponse.success(artwork)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ApiResponse.error("Artwork not found")));
    }

    /** GET /api/v1/artworks/artist/{artistId} */
    @GetMapping("/artist/{artistId}")
    public ResponseEntity<ApiResponse<?>> getArtworksByArtist(@PathVariable String artistId) {
        return ResponseEntity.ok(ApiResponse.success(artworkService.getArtworksByArtist(artistId)));
    }

    /** POST /api/v1/artworks/upload (multipart) */
    @PreAuthorize("hasAnyRole('ARTIST','ADMIN')")
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Artwork>> uploadArtwork(
            @RequestParam("title") String title,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam("price") BigDecimal price,
            @RequestParam(value = "category", defaultValue = "Painting") String category,
            @RequestParam("artistId") String artistId,
            @RequestPart("image") MultipartFile image) {

        Artwork artwork = artworkService.uploadArtwork(title, description, price, category, artistId, image);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Artwork uploaded", artwork));
    }

    /** PUT /api/v1/artworks/{id} */
    @PreAuthorize("hasAnyRole('ARTIST','ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Artwork>> updateArtwork(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body) {

        String title       = (String) body.get("title");
        String description = (String) body.get("description");
        String category    = (String) body.get("category");
        BigDecimal price   = body.get("price") != null
                ? new BigDecimal(body.get("price").toString()) : null;

        Artwork updated = artworkService.updateArtwork(id, title, description, price, category);
        return ResponseEntity.ok(ApiResponse.success(updated));
    }

    /** DELETE /api/v1/artworks/{id} */
    @PreAuthorize("hasAnyRole('ARTIST','ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteArtwork(@PathVariable Long id) {
        artworkService.deleteArtwork(id);
        return ResponseEntity.ok(ApiResponse.success("Artwork deleted", null));
    }

    /** POST /api/v1/artworks/{id}/like */
    @PostMapping("/{id}/like")
    public ResponseEntity<ApiResponse<Artwork>> likeArtwork(@PathVariable Long id) {
        Artwork artwork = artworkService.toggleLike(id);
        return ResponseEntity.ok(ApiResponse.success(artwork));
    }

    /** PUT /api/v1/artworks/{id}/view — called on artwork detail page load */
    @PutMapping("/{id}/view")
    public ResponseEntity<ApiResponse<Void>> incrementView(@PathVariable Long id) {
        artworkService.incrementViews(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}

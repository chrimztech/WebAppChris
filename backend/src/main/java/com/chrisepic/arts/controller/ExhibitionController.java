package com.chrisepic.arts.controller;

import com.chrisepic.arts.domain.entity.Exhibition;
import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.service.ExhibitionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/exhibitions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ExhibitionController {

    private final ExhibitionService exhibitionService;

    @GetMapping
    public ResponseEntity<ApiResponse<Iterable<Exhibition>>> getAllExhibitions() {
        return ResponseEntity.ok(ApiResponse.success(exhibitionService.getAllExhibitions()));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<Iterable<Exhibition>>> getExhibitionsByStatus(
            @PathVariable Exhibition.ExhibitionStatus status) {
        return ResponseEntity.ok(ApiResponse.success(exhibitionService.getExhibitionsByStatus(status)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<ApiResponse<Exhibition>> createExhibition(@RequestBody Exhibition exhibition) {
        Exhibition created = exhibitionService.createExhibition(exhibition);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Exhibition created", created));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Exhibition>> updateExhibition(
            @PathVariable Long id, @RequestBody Exhibition exhibition) {
        return ResponseEntity.ok(ApiResponse.success(exhibitionService.updateExhibition(id, exhibition)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExhibition(@PathVariable Long id) {
        exhibitionService.deleteExhibition(id);
        return ResponseEntity.ok(ApiResponse.success("Exhibition deleted", null));
    }
}

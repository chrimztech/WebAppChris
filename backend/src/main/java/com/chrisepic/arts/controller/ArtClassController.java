package com.chrisepic.arts.controller;

import com.chrisepic.arts.domain.entity.ArtClass;
import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.service.ArtClassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/classes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ArtClassController {

    private final ArtClassService artClassService;

    @GetMapping
    public ResponseEntity<ApiResponse<Iterable<ArtClass>>> getAllClasses() {
        return ResponseEntity.ok(ApiResponse.success(artClassService.getAllClasses()));
    }

    @GetMapping("/instructor/{instructorId}")
    public ResponseEntity<ApiResponse<Iterable<ArtClass>>> getClassesByInstructor(
            @PathVariable String instructorId) {
        return ResponseEntity.ok(ApiResponse.success(artClassService.getClassesByInstructor(instructorId)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<ApiResponse<ArtClass>> createClass(@RequestBody ArtClass artClass) {
        ArtClass created = artClassService.createClass(artClass);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Class created", created));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ArtClass>> updateClass(
            @PathVariable Long id, @RequestBody ArtClass artClass) {
        return ResponseEntity.ok(ApiResponse.success(artClassService.updateClass(id, artClass)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteClass(@PathVariable Long id) {
        artClassService.deleteClass(id);
        return ResponseEntity.ok(ApiResponse.success("Class deleted", null));
    }
}

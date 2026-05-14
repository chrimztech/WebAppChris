package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getAdminStats() {
        Map<String, Object> stats = analyticsService.getAdminDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    @PreAuthorize("hasAnyRole('ARTIST','ADMIN')")
    @GetMapping("/artist/{artistId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getArtistStats(
            @PathVariable String artistId) {
        Map<String, Object> stats = analyticsService.getArtistDashboardStats(artistId);
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    @PreAuthorize("hasAnyRole('ARTIST','ADMIN')")
    @GetMapping("/artist/{artistId}/earnings")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getArtistEarnings(
            @PathVariable String artistId) {
        Map<String, Object> earnings = analyticsService.getArtistEarnings(artistId);
        return ResponseEntity.ok(ApiResponse.success(earnings));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/monthly")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getMonthlyAnalytics(
            @RequestParam(defaultValue = "2024") int year,
            @RequestParam(defaultValue = "1") int month) {
        Map<String, Object> analytics = analyticsService.getMonthlyAnalytics(year, month);
        return ResponseEntity.ok(ApiResponse.success(analytics));
    }
}

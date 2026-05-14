package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.domain.entity.Commission;
import com.chrisepic.arts.service.CommissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/commissions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CommissionController {

    private final CommissionService commissionService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Commission>>> getAllCommissions(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String artistId,
            @RequestParam(required = false) String customerId) {
        List<Commission> commissions = commissionService.getAll(status, artistId, customerId);
        return ResponseEntity.ok(ApiResponse.success(commissions));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Commission>> getCommissionById(@PathVariable Long id) {
        return commissionService.getById(id)
                .map(c -> ResponseEntity.ok(ApiResponse.success(c)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse.error("Commission not found")));
    }

    @PreAuthorize("isAuthenticated()")
    @PostMapping
    public ResponseEntity<ApiResponse<Commission>> createCommission(@RequestBody Map<String, Object> body) {
        String title = (String) body.get("title");
        String description = (String) body.get("description");
        BigDecimal budget = body.get("budget") != null ? new BigDecimal(body.get("budget").toString()) : BigDecimal.ZERO;
        String artistId = body.get("artistId") != null ? body.get("artistId").toString() : null;
        String customerId = body.get("customerId") != null ? body.get("customerId").toString() : null;

        if (title == null || artistId == null || customerId == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("title, artistId, and customerId are required"));
        }

        Commission commission = commissionService.createCommission(title, description, budget, artistId, customerId);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Commission created successfully", commission));
    }

    @PreAuthorize("hasAnyRole('ARTIST','ADMIN')")
    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Commission>> updateCommissionStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        String status = body.get("status");
        if (status == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("status is required"));
        }
        Commission updated = commissionService.updateStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success(updated));
    }

    @PreAuthorize("isAuthenticated()")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCommission(@PathVariable Long id) {
        commissionService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Commission deleted successfully", null));
    }
}

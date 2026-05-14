package com.chrisepic.arts.controller;

import com.chrisepic.arts.domain.entity.Equipment;
import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.service.EquipmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/equipment")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EquipmentController {

    private final EquipmentService equipmentService;

    @GetMapping
    public ResponseEntity<ApiResponse<Iterable<Equipment>>> getAllEquipment() {
        return ResponseEntity.ok(ApiResponse.success(equipmentService.getAllEquipment()));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<Iterable<Equipment>>> getEquipmentByCategory(
            @PathVariable String category) {
        return ResponseEntity.ok(ApiResponse.success(equipmentService.getEquipmentByCategory(category)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<ApiResponse<Equipment>> addEquipment(@RequestBody Equipment equipment) {
        Equipment created = equipmentService.addEquipment(equipment);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Equipment added", created));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Equipment>> updateEquipment(
            @PathVariable Long id, @RequestBody Equipment equipment) {
        return ResponseEntity.ok(ApiResponse.success(equipmentService.updateEquipment(id, equipment)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEquipment(@PathVariable Long id) {
        equipmentService.deleteEquipment(id);
        return ResponseEntity.ok(ApiResponse.success("Equipment deleted", null));
    }
}

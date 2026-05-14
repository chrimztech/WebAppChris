package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Equipment;
import com.chrisepic.arts.repository.EquipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;

    @Transactional
    public Equipment addEquipment(Equipment equipment) {
        return equipmentRepository.save(equipment);
    }

    @Transactional
    public Equipment updateEquipment(Long id, Equipment updated) {
        return equipmentRepository.findById(id).map(existing -> {
            if (updated.getName() != null) existing.setName(updated.getName());
            if (updated.getDescription() != null) existing.setDescription(updated.getDescription());
            if (updated.getPrice() != null) existing.setPrice(updated.getPrice());
            if (updated.getCategory() != null) existing.setCategory(updated.getCategory());
            if (updated.getBrand() != null) existing.setBrand(updated.getBrand());
            if (updated.getQuantity() != null) existing.setQuantity(updated.getQuantity());
            if (updated.getInStock() != null) existing.setInStock(updated.getInStock());
            if (updated.getImageUrl() != null) existing.setImageUrl(updated.getImageUrl());
            return equipmentRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Equipment not found: " + id));
    }

    @Transactional
    public void deleteEquipment(Long id) {
        equipmentRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Iterable<Equipment> getAllEquipment() {
        return equipmentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Iterable<Equipment> getEquipmentByCategory(String category) {
        return equipmentRepository.findByCategory(category);
    }
}

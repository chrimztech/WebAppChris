package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.ArtClass;
import com.chrisepic.arts.repository.ArtClassRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ArtClassService {

    private final ArtClassRepository artClassRepository;

    @Transactional
    public ArtClass createClass(ArtClass artClass) {
        return artClassRepository.save(artClass);
    }

    @Transactional
    public ArtClass updateClass(Long id, ArtClass updated) {
        return artClassRepository.findById(id).map(existing -> {
            if (updated.getTitle() != null) existing.setTitle(updated.getTitle());
            if (updated.getDescription() != null) existing.setDescription(updated.getDescription());
            if (updated.getPrice() != null) existing.setPrice(updated.getPrice());
            if (updated.getCapacity() != null) existing.setCapacity(updated.getCapacity());
            if (updated.getCategory() != null) existing.setCategory(updated.getCategory());
            if (updated.getStartDate() != null) existing.setStartDate(updated.getStartDate());
            if (updated.getEndDate() != null) existing.setEndDate(updated.getEndDate());
            if (updated.getImageUrl() != null) existing.setImageUrl(updated.getImageUrl());
            return artClassRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Class not found: " + id));
    }

    @Transactional
    public void deleteClass(Long id) {
        artClassRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Iterable<ArtClass> getAllClasses() {
        return artClassRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Iterable<ArtClass> getClassesByInstructor(String instructorId) {
        return artClassRepository.findByInstructorId(instructorId);
    }
}

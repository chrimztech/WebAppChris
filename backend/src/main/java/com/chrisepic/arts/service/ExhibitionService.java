package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Exhibition;
import com.chrisepic.arts.repository.ExhibitionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ExhibitionService {

    private final ExhibitionRepository exhibitionRepository;

    @Transactional
    public Exhibition createExhibition(Exhibition exhibition) {
        return exhibitionRepository.save(exhibition);
    }

    @Transactional
    public Exhibition updateExhibition(Long id, Exhibition updated) {
        return exhibitionRepository.findById(id).map(existing -> {
            if (updated.getTitle() != null) existing.setTitle(updated.getTitle());
            if (updated.getDescription() != null) existing.setDescription(updated.getDescription());
            if (updated.getLocation() != null) existing.setLocation(updated.getLocation());
            if (updated.getStartDate() != null) existing.setStartDate(updated.getStartDate());
            if (updated.getEndDate() != null) existing.setEndDate(updated.getEndDate());
            if (updated.getStatus() != null) existing.setStatus(updated.getStatus());
            if (updated.getCurator() != null) existing.setCurator(updated.getCurator());
            return exhibitionRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Exhibition not found: " + id));
    }

    @Transactional
    public void deleteExhibition(Long id) {
        exhibitionRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Iterable<Exhibition> getAllExhibitions() {
        return exhibitionRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Iterable<Exhibition> getExhibitionsByStatus(Exhibition.ExhibitionStatus status) {
        return exhibitionRepository.findByStatus(status);
    }
}

package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.Exhibition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExhibitionRepository extends JpaRepository<Exhibition, Long> {
    List<Exhibition> findByStatus(Exhibition.ExhibitionStatus status);
}

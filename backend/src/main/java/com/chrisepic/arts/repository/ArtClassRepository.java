package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.ArtClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ArtClassRepository extends JpaRepository<ArtClass, Long> {
    List<ArtClass> findByInstructorId(String instructorId);
}

package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.Commission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CommissionRepository extends JpaRepository<Commission, Long> {

       List<Commission> findByArtistId(String artistId);

       List<Commission> findByCustomerId(String customerId);

       List<Commission> findByStatus(Commission.CommissionStatus status);

       Optional<Commission> findByReferenceNumber(String referenceNumber);

       // ── Analytics queries ─────────────────────────────────────────────────────

       long countByStatus(Commission.CommissionStatus status);

       @Query("SELECT COUNT(c) FROM Commission c WHERE c.status IN :statuses")
       long countByStatusIn(@Param("statuses") List<Commission.CommissionStatus> statuses);

       @Query("SELECT COALESCE(SUM(c.budget), 0) FROM Commission c WHERE c.status = :status")
       BigDecimal sumBudgetByStatus(@Param("status") Commission.CommissionStatus status);

       long countByArtistIdAndStatus(String artistId, Commission.CommissionStatus status);

       @Query("SELECT COUNT(c) FROM Commission c WHERE c.artistId = :artistId AND c.status IN :statuses")
       long countByArtistIdAndStatusIn(@Param("artistId") String artistId,
                     @Param("statuses") List<Commission.CommissionStatus> statuses);

       @Query("SELECT COALESCE(SUM(c.budget), 0) FROM Commission c WHERE c.artistId = :artistId AND c.status = :status")
       BigDecimal sumBudgetByArtistIdAndStatus(@Param("artistId") String artistId,
                     @Param("status") Commission.CommissionStatus status);

       @Query("SELECT COALESCE(SUM(c.budget), 0) FROM Commission c WHERE c.artistId = :artistId AND c.status IN :statuses")
       BigDecimal sumBudgetByArtistIdAndStatusIn(@Param("artistId") String artistId,
                     @Param("statuses") List<Commission.CommissionStatus> statuses);

       @Query("SELECT COUNT(c) FROM Commission c WHERE c.createdAt >= :start AND c.createdAt < :end")
       long countByCreatedAtBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

       @Query("SELECT COALESCE(SUM(c.budget), 0) FROM Commission c WHERE c.status = :status " +
                     "AND c.createdAt >= :start AND c.createdAt < :end")
       BigDecimal sumBudgetByStatusAndCreatedAtBetween(@Param("status") Commission.CommissionStatus status,
                     @Param("start") LocalDateTime start,
                     @Param("end") LocalDateTime end);
}

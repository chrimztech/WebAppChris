package com.chrisepic.arts.repository;

import com.chrisepic.arts.domain.entity.Artwork;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ArtworkRepository extends JpaRepository<Artwork, Long> {

        List<Artwork> findByArtistId(String artistId);

        List<Artwork> findByCategory(String category);

        boolean existsByIdAndArtistId(Long id, String artistId);

        /**
         * Flexible filter query — any null param is ignored so all combinations work.
         * Uses COALESCE to handle NULL parameters safely without type inference issues.
         */
        @Query("SELECT a FROM Artwork a WHERE " +
                        "LOWER(a.category) = LOWER(COALESCE(:category, a.category)) AND " +
                        "a.artistId = COALESCE(:artistId, a.artistId) AND " +
                        "(LOWER(a.title) LIKE LOWER(CONCAT('%', COALESCE(:search, a.title), '%')) " +
                        "   OR LOWER(a.description) LIKE LOWER(CONCAT('%', COALESCE(:search, a.description), '%')))")
        Page<Artwork> findByFilters(
                        @Param("category") String category,
                        @Param("artistId") String artistId,
                        @Param("search") String search,
                        Pageable pageable);

        @Query("SELECT COUNT(a) FROM Artwork a WHERE a.artistId = :artistId")
        long countByArtistId(@Param("artistId") String artistId);

        @Query("SELECT SUM(a.views) FROM Artwork a WHERE a.artistId = :artistId")
        Long sumViewsByArtistId(@Param("artistId") String artistId);

        @Query("SELECT SUM(a.likes) FROM Artwork a WHERE a.artistId = :artistId")
        Long sumLikesByArtistId(@Param("artistId") String artistId);

        @Query("SELECT SUM(a.sales) FROM Artwork a WHERE a.artistId = :artistId")
        Long sumSalesByArtistId(@Param("artistId") String artistId);

        @Query("SELECT COUNT(a) FROM Artwork a WHERE a.createdAt >= :start AND a.createdAt < :end")
        long countByCreatedAtBetween(@Param("start") java.time.LocalDateTime start,
                        @Param("end") java.time.LocalDateTime end);
}

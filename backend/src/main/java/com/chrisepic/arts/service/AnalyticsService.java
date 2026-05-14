package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Commission;
import com.chrisepic.arts.domain.entity.Order;
import com.chrisepic.arts.repository.ArtworkRepository;
import com.chrisepic.arts.repository.CommissionRepository;
import com.chrisepic.arts.repository.OrderRepository;
import com.chrisepic.arts.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

        private final UserRepository userRepository;
        private final ArtworkRepository artworkRepository;
        private final CommissionRepository commissionRepository;
        private final OrderRepository orderRepository;

        public Map<String, Object> getAdminDashboardStats() {
                Map<String, Object> stats = new HashMap<>();

                // User stats
                long totalUsers = userRepository.count();
                long activeArtists = userRepository.countByRole("ARTIST");
                long totalCustomers = userRepository.countByRole("CUSTOMER");

                stats.put("totalUsers", totalUsers);
                stats.put("activeArtists", activeArtists);
                stats.put("totalCustomers", totalCustomers);

                // New users today
                LocalDateTime startOfDay = LocalDateTime.of(LocalDate.now(), LocalTime.MIN);
                LocalDateTime endOfDay = LocalDateTime.of(LocalDate.now(), LocalTime.MAX);
                long newUsersToday = userRepository.countByCreatedAtBetween(startOfDay, endOfDay);
                stats.put("newUsersToday", newUsersToday);

                // Artwork stats
                long totalArtworks = artworkRepository.count();
                stats.put("totalArtworks", totalArtworks);

                // Commission stats
                long pendingCommissions = commissionRepository.countByStatus(Commission.CommissionStatus.PENDING);
                long activeCommissions = commissionRepository.countByStatusIn(
                                java.util.List.of(Commission.CommissionStatus.ACCEPTED,
                                                Commission.CommissionStatus.IN_PROGRESS));

                stats.put("pendingCommissions", pendingCommissions);
                stats.put("activeCommissions", activeCommissions);

                // Order stats (transactions)
                long totalOrders = orderRepository.count();
                stats.put("totalTransactions", totalOrders);

                long ordersToday = orderRepository.countByCreatedAtBetween(startOfDay, endOfDay);
                stats.put("transactionsToday", ordersToday);

                // Revenue: sum of completed commission budgets + paid/delivered orders
                BigDecimal commissionRevenue = commissionRepository
                                .sumBudgetByStatus(Commission.CommissionStatus.COMPLETED);
                BigDecimal orderRevenue = orderRepository.sumTotalAmountByStatusIn(
                                java.util.List.of(Order.OrderStatus.PAID, Order.OrderStatus.DELIVERED,
                                                Order.OrderStatus.SHIPPED));

                BigDecimal totalRevenue = (commissionRevenue != null ? commissionRevenue : BigDecimal.ZERO)
                                .add(orderRevenue != null ? orderRevenue : BigDecimal.ZERO);
                stats.put("platformRevenue", totalRevenue);

                // Disputes: not implemented yet, return 0
                stats.put("activeDisputes", 0);

                // Subscription stats: use role distribution as proxy (since no subscription
                // tiers exist)
                // This maps roles to tier-like categories
                Map<String, Object> subscriptionStats = new HashMap<>();
                subscriptionStats.put("Free",
                                Map.of("count", totalUsers - activeArtists - totalCustomers, "percentage", 0));
                subscriptionStats.put("Basic", Map.of("count", totalCustomers, "percentage", 0));
                subscriptionStats.put("Professional", Map.of("count", activeArtists, "percentage", 0));
                // No Studio/Gallery tiers in current system
                stats.put("subscriptionStats", subscriptionStats);

                return stats;
        }

        public Map<String, Object> getArtistDashboardStats(String artistId) {
                Map<String, Object> stats = new HashMap<>();

                // Artwork aggregate stats using DB queries
                long totalArtworks = artworkRepository.countByArtistId(artistId);
                Long totalViews = artworkRepository.sumViewsByArtistId(artistId);
                Long totalLikes = artworkRepository.sumLikesByArtistId(artistId);
                Long totalSales = artworkRepository.sumSalesByArtistId(artistId);

                stats.put("totalArtworks", totalArtworks);
                stats.put("totalViews", totalViews != null ? totalViews : 0L);
                stats.put("totalLikes", totalLikes != null ? totalLikes : 0L);
                stats.put("totalSales", totalSales != null ? totalSales : 0L);

                // Commission stats
                long pendingCommissions = commissionRepository.countByArtistIdAndStatus(artistId,
                                Commission.CommissionStatus.PENDING);
                long activeCommissions = commissionRepository.countByArtistIdAndStatusIn(artistId,
                                java.util.List.of(Commission.CommissionStatus.ACCEPTED,
                                                Commission.CommissionStatus.IN_PROGRESS));
                long completedCommissions = commissionRepository.countByArtistIdAndStatus(artistId,
                                Commission.CommissionStatus.COMPLETED);

                stats.put("pendingCommissions", pendingCommissions);
                stats.put("activeCommissions", activeCommissions);
                stats.put("completedCommissions", completedCommissions);

                // Revenue from completed commissions
                BigDecimal totalRevenue = commissionRepository.sumBudgetByArtistIdAndStatus(artistId,
                                Commission.CommissionStatus.COMPLETED);
                stats.put("totalRevenue", totalRevenue != null ? totalRevenue : BigDecimal.ZERO);

                return stats;
        }

        public Map<String, Object> getArtistEarnings(String artistId) {
                Map<String, Object> earnings = new HashMap<>();

                // Total earnings from completed commissions
                BigDecimal totalEarnings = commissionRepository.sumBudgetByArtistIdAndStatus(artistId,
                                Commission.CommissionStatus.COMPLETED);
                earnings.put("totalEarnings", totalEarnings != null ? totalEarnings : BigDecimal.ZERO);

                // Earnings by status
                BigDecimal pendingEarnings = commissionRepository.sumBudgetByArtistIdAndStatus(artistId,
                                Commission.CommissionStatus.PENDING);
                BigDecimal activeEarnings = commissionRepository.sumBudgetByArtistIdAndStatusIn(artistId,
                                java.util.List.of(Commission.CommissionStatus.ACCEPTED,
                                                Commission.CommissionStatus.IN_PROGRESS));

                earnings.put("pendingEarnings", pendingEarnings != null ? pendingEarnings : BigDecimal.ZERO);
                earnings.put("activeEarnings", activeEarnings != null ? activeEarnings : BigDecimal.ZERO);

                // Recent completed commissions count
                long completedCount = commissionRepository.countByArtistIdAndStatus(artistId,
                                Commission.CommissionStatus.COMPLETED);
                earnings.put("completedCount", completedCount);

                return earnings;
        }

        public Map<String, Object> getMonthlyAnalytics(int year, int month) {
                Map<String, Object> analytics = new HashMap<>();

                LocalDateTime startDate = LocalDateTime.of(year, month, 1, 0, 0);
                LocalDateTime endDate = startDate.plusMonths(1);

                long newArtworks = artworkRepository.countByCreatedAtBetween(startDate, endDate);
                long newUsers = userRepository.countByCreatedAtBetween(startDate, endDate);
                long newCommissions = commissionRepository.countByCreatedAtBetween(startDate, endDate);
                BigDecimal monthRevenue = commissionRepository.sumBudgetByStatusAndCreatedAtBetween(
                                Commission.CommissionStatus.COMPLETED, startDate, endDate);

                analytics.put("month", month);
                analytics.put("year", year);
                analytics.put("newArtworks", newArtworks);
                analytics.put("newUsers", newUsers);
                analytics.put("newCommissions", newCommissions);
                analytics.put("revenue", monthRevenue != null ? monthRevenue : BigDecimal.ZERO);

                return analytics;
        }
}

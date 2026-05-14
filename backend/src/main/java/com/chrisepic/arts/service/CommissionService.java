package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.Commission;
import com.chrisepic.arts.domain.entity.Notification;
import com.chrisepic.arts.repository.CommissionRepository;
import com.chrisepic.arts.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class CommissionService {

    private final CommissionRepository commissionRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public Commission createCommission(String title, String description, BigDecimal budget,
                                       String artistId, String customerId) {
        if (!userRepository.existsById(Long.parseLong(artistId))) {
            throw new RuntimeException("Artist not found: " + artistId);
        }

        Commission commission = new Commission();
        commission.setTitle(title);
        commission.setDescription(description);
        commission.setBudget(budget);
        commission.setStatus(Commission.CommissionStatus.PENDING);
        commission.setArtistId(artistId);
        commission.setCustomerId(customerId);
        commission.setReferenceNumber("COM-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        Commission saved = commissionRepository.save(commission);

        // Notify artist
        String customerName = userRepository.findById(Long.parseLong(customerId))
                .map(u -> u.getFirstName() + " " + u.getLastName())
                .orElse("A customer");
        notificationService.createNotification(
                artistId,
                "New Commission Request",
                customerName + " has requested a commission: " + title,
                Notification.NotificationType.COMMISSION.name(),
                "/dashboard/artist");

        return saved;
    }

    @Transactional(readOnly = true)
    public List<Commission> getAll(String status, String artistId, String customerId) {
        return commissionRepository.findAll().stream()
                .filter(c -> status == null || c.getStatus().name().equalsIgnoreCase(status))
                .filter(c -> artistId == null || c.getArtistId().equals(artistId))
                .filter(c -> customerId == null || c.getCustomerId().equals(customerId))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<Commission> getById(Long id) {
        return commissionRepository.findById(id);
    }

    public Commission updateStatus(Long id, String status) {
        Commission commission = commissionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commission not found: " + id));

        Commission.CommissionStatus newStatus;
        try {
            newStatus = Commission.CommissionStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid commission status: " + status);
        }

        commission.setStatus(newStatus);
        Commission updated = commissionRepository.save(commission);

        // Notify customer of status change
        notificationService.createNotification(
                commission.getCustomerId(),
                "Commission Status Updated",
                "Your commission '" + commission.getTitle() + "' is now " + newStatus.name().replace("_", " "),
                Notification.NotificationType.COMMISSION.name(),
                "/commissions");

        return updated;
    }

    public void delete(Long id) {
        if (!commissionRepository.existsById(id)) {
            throw new RuntimeException("Commission not found: " + id);
        }
        commissionRepository.deleteById(id);
    }
}

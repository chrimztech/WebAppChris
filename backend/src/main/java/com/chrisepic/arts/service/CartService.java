package com.chrisepic.arts.service;

import com.chrisepic.arts.domain.entity.CartItem;
import com.chrisepic.arts.domain.entity.Order;
import com.chrisepic.arts.domain.entity.OrderItem;
import com.chrisepic.arts.domain.entity.Notification;
import com.chrisepic.arts.repository.ArtworkRepository;
import com.chrisepic.arts.repository.CartRepository;
import com.chrisepic.arts.repository.OrderItemRepository;
import com.chrisepic.arts.repository.OrderRepository;
import com.chrisepic.arts.dto.CartItemDTO;
import com.chrisepic.arts.dto.OrderDTO;
import com.chrisepic.arts.dto.OrderItemDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class CartService {

    private final CartRepository cartRepository;
    private final ArtworkRepository artworkRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final NotificationService notificationService;

    public CartItemDTO addToCart(String userId, Long artworkId) {
        // Check if artwork exists
        var artwork = artworkRepository.findById(artworkId)
                .orElseThrow(() -> new RuntimeException("Artwork not found"));

        // Check if already in cart
        var existingItem = cartRepository.findByUserIdAndArtworkId(userId, artworkId);
        if (existingItem.isPresent()) {
            throw new RuntimeException("Artwork already in cart");
        }

        CartItem cartItem = new CartItem();
        cartItem.setUserId(userId);
        cartItem.setArtworkId(artworkId);
        cartItem.setQuantity(1);
        cartItem.setAddedAt(LocalDateTime.now());

        CartItem saved = cartRepository.save(cartItem);
        return convertToDTO(saved);
    }

    public List<CartItemDTO> getCartItems(String userId) {
        return cartRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public void removeFromCart(String userId, Long artworkId) {
        cartRepository.findByUserIdAndArtworkId(userId, artworkId)
                .ifPresent(cartRepository::delete);
    }

    public CartItemDTO updateQuantity(String userId, Long artworkId, Integer quantity) {
        if (quantity < 1) {
            throw new RuntimeException("Quantity must be at least 1");
        }

        CartItem cartItem = cartRepository.findByUserIdAndArtworkId(userId, artworkId)
                .orElseThrow(() -> new RuntimeException("Item not in cart"));

        cartItem.setQuantity(quantity);
        CartItem saved = cartRepository.save(cartItem);
        return convertToDTO(saved);
    }

    public void clearCart(String userId) {
        cartRepository.deleteByUserId(userId);
    }

    public BigDecimal getCartTotal(String userId) {
        List<CartItem> items = cartRepository.findByUserId(userId);
        return items.stream()
                .map(item -> {
                    var artwork = artworkRepository.findById(item.getArtworkId());
                    return artwork.map(a -> a.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                            .orElse(BigDecimal.ZERO);
                })
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public OrderDTO checkout(String userId, String shippingAddress) {
        List<CartItem> cartItems = cartRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        // Calculate total
        BigDecimal total = cartItems.stream()
                .map(item -> {
                    var artwork = artworkRepository.findById(item.getArtworkId());
                    return artwork.map(a -> a.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                            .orElse(BigDecimal.ZERO);
                })
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Create order
        Order order = new Order();
        order.setUserId(userId);
        order.setOrderNumber("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        order.setTotalAmount(total);
        order.setStatus(Order.OrderStatus.PENDING);
        order.setShippingAddress(shippingAddress);
        order.setCreatedAt(LocalDateTime.now());

        Order savedOrder = orderRepository.save(order);

        // Create order items
        for (CartItem cartItem : cartItems) {
            var artwork = artworkRepository.findById(cartItem.getArtworkId())
                    .orElseThrow(() -> new RuntimeException("Artwork not found"));

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(savedOrder);
            orderItem.setArtworkId(cartItem.getArtworkId());
            orderItem.setArtworkTitle(artwork.getTitle());
            orderItem.setArtworkImageUrl(artwork.getImageUrl());
            orderItem.setArtistId(artwork.getArtistId());
            orderItem.setPrice(artwork.getPrice());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setSubtotal(artwork.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));

            orderItemRepository.save(orderItem);

            // Update artwork sales count
            artwork.setSales(artwork.getSales() + cartItem.getQuantity());
            artworkRepository.save(artwork);
        }

        // Clear cart
        cartRepository.deleteByUserId(userId);

        // Notify artists
        for (CartItem cartItem : cartItems) {
            var artwork = artworkRepository.findById(cartItem.getArtworkId());
            artwork.ifPresent(a -> {
                notificationService.createNotification(
                        a.getArtistId(),
                        "New Order Received",
                        "You have a new order for: " + a.getTitle(),
                        Notification.NotificationType.SYSTEM.name(),
                        "/dashboard/artist");
            });
        }

        return convertToDTO(savedOrder);
    }

    private CartItemDTO convertToDTO(CartItem item) {
        var artwork = artworkRepository.findById(item.getArtworkId());
        BigDecimal price = artwork.map(a -> a.getPrice()).orElse(BigDecimal.ZERO);
        BigDecimal subtotal = price.multiply(BigDecimal.valueOf(item.getQuantity()));

        return CartItemDTO.builder()
                .id(item.getId())
                .userId(item.getUserId())
                .artworkId(item.getArtworkId())
                .artworkTitle(artwork.map(a -> a.getTitle()).orElse("Unknown"))
                .artworkImageUrl(artwork.map(a -> a.getImageUrl()).orElse(""))
                .quantity(item.getQuantity())
                .price(price)
                .subtotal(subtotal)
                .addedAt(item.getAddedAt())
                .build();
    }

    private OrderDTO convertToDTO(Order order) {
        List<OrderItemDTO> itemDTOs = orderItemRepository.findAll().stream()
                .filter(item -> item.getOrder().getId().equals(order.getId()))
                .map(item -> OrderItemDTO.builder()
                        .id(item.getId())
                        .artworkId(item.getArtworkId())
                        .artworkTitle(item.getArtworkTitle())
                        .artworkImageUrl(item.getArtworkImageUrl())
                        .artistId(item.getArtistId())
                        .price(item.getPrice())
                        .quantity(item.getQuantity())
                        .subtotal(item.getSubtotal())
                        .build())
                .collect(Collectors.toList());

        return OrderDTO.builder()
                .id(order.getId())
                .userId(order.getUserId())
                .orderNumber(order.getOrderNumber())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus().name())
                .paymentReference(order.getPaymentReference())
                .shippingAddress(order.getShippingAddress())
                .createdAt(order.getCreatedAt())
                .items(itemDTOs)
                .build();
    }
}

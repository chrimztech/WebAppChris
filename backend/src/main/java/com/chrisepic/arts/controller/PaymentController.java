package com.chrisepic.arts.controller;

import com.chrisepic.arts.dto.ApiResponse;
import com.chrisepic.arts.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/initialize")
    public ResponseEntity<ApiResponse<Map<String, Object>>> initializePayment(
            @RequestBody PaymentRequest request) {

        String reference = "PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        Map<String, Object> payment = paymentService.initializePayment(
                request.getEmail(),
                request.getAmount(),
                reference);

        return ResponseEntity.ok(ApiResponse.success(payment));
    }

    @GetMapping("/verify/{reference}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> verifyPayment(
            @PathVariable String reference) {

        Map<String, Object> verification = paymentService.verifyPayment(reference);

        if ((boolean) verification.get("success")) {
            return ResponseEntity.ok(ApiResponse.success(verification));
        }

        return ResponseEntity.badRequest().body(ApiResponse.error("Payment verification failed"));
    }

    @PostMapping("/refund")
    public ResponseEntity<ApiResponse<Map<String, Object>>> createRefund(
            @RequestBody RefundRequest request) {

        Map<String, Object> refund = paymentService.createRefund(
                request.getTransactionReference(),
                request.getAmount());

        return ResponseEntity.ok(ApiResponse.success(refund));
    }

    @GetMapping("/public-key")
    public ResponseEntity<ApiResponse<Map<String, String>>> getPublicKey() {
        Map<String, String> response = Map.of("publicKey", paymentService.getPublicKey());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    // Request DTOs
    static class PaymentRequest {
        private String email;
        private BigDecimal amount;

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public BigDecimal getAmount() {
            return amount;
        }

        public void setAmount(BigDecimal amount) {
            this.amount = amount;
        }
    }

    static class RefundRequest {
        private String transactionReference;
        private BigDecimal amount;

        public String getTransactionReference() {
            return transactionReference;
        }

        public void setTransactionReference(String transactionReference) {
            this.transactionReference = transactionReference;
        }

        public BigDecimal getAmount() {
            return amount;
        }

        public void setAmount(BigDecimal amount) {
            this.amount = amount;
        }
    }
}

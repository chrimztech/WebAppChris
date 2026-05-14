package com.chrisepic.arts.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:noreply@chrisepic.com}")
    private String fromEmail;

    @Async
    public void sendWelcomeEmail(String email, String firstName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(email);
            message.setSubject("Welcome to ChrisEpic Arts!");
            message.setText(String.format(
                    "Hello %s,\n\n" +
                            "Welcome to ChrisEpic Arts! We're excited to have you on board.\n\n" +
                            "You can now:\n" +
                            "- Browse and purchase artworks\n" +
                            "- Connect with talented artists\n" +
                            "- Request commissions\n" +
                            "- And much more!\n\n" +
                            "Best regards,\n" +
                            "The ChrisEpic Arts Team",
                    firstName));

            mailSender.send(message);
            log.info("Welcome email sent to: {}", email);
        } catch (Exception e) {
            log.error("Failed to send welcome email to: {}", email, e);
        }
    }

    @Async
    public void sendCommissionRequestEmail(String artistEmail, String customerName, String commissionTitle) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(artistEmail);
            message.setSubject("New Commission Request");
            message.setText(String.format(
                    "Hello,\n\n" +
                            "You have a new commission request from %s.\n\n" +
                            "Commission: %s\n\n" +
                            "Please log in to your dashboard to view and respond to this request.\n\n" +
                            "Best regards,\n" +
                            "The ChrisEpic Arts Team",
                    customerName,
                    commissionTitle));

            mailSender.send(message);
            log.info("Commission request email sent to: {}", artistEmail);
        } catch (Exception e) {
            log.error("Failed to send commission request email to: {}", artistEmail, e);
        }
    }

    @Async
    public void sendCommissionStatusEmail(String customerEmail, String artistName, String commissionTitle,
            String status) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(customerEmail);
            message.setSubject(String.format("Commission %s - %s", commissionTitle, status));
            message.setText(String.format(
                    "Hello,\n\n" +
                            "Your commission request '%s' has been %s by %s.\n\n" +
                            "Please log in to your dashboard to view the details.\n\n" +
                            "Best regards,\n" +
                            "The ChrisEpic Arts Team",
                    commissionTitle,
                    status.toLowerCase(),
                    artistName));

            mailSender.send(message);
            log.info("Commission status email sent to: {}", customerEmail);
        } catch (Exception e) {
            log.error("Failed to send commission status email to: {}", customerEmail, e);
        }
    }

    @Async
    public void sendPasswordResetEmail(String email, String resetToken) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(email);
            message.setSubject("Password Reset - ChrisEpic Arts");
            message.setText(
                    "Hello,\n\n" +
                            "You requested a password reset.\n\n" +
                            "Use the following code to reset your password: " + resetToken + "\n\n" +
                            "This code will expire in 1 hour.\n\n" +
                            "If you didn't request this, please ignore this email.\n\n" +
                            "Best regards,\n" +
                            "The ChrisEpic Arts Team");

            mailSender.send(message);
            log.info("Password reset email sent to: {}", email);
        } catch (Exception e) {
            log.error("Failed to send password reset email to: {}", email, e);
        }
    }

    @Async
    public void sendOrderConfirmationEmail(String customerEmail, String orderNumber, double amount) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(customerEmail);
            message.setSubject("Order Confirmation - ChrisEpic Arts");
            message.setText(String.format(
                    "Hello,\n\n" +
                            "Thank you for your purchase!\n\n" +
                            "Order Number: %s\n" +
                            "Amount: ZMW %.2f\n\n" +
                            "You will receive a confirmation once your order is processed.\n\n" +
                            "Best regards,\n" +
                            "The ChrisEpic Arts Team",
                    orderNumber,
                    amount));

            mailSender.send(message);
            log.info("Order confirmation email sent to: {}", customerEmail);
        } catch (Exception e) {
            log.error("Failed to send order confirmation email to: {}", customerEmail, e);
        }
    }
}

package com.chrisepic.arts;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * ChrisEpic Arts - Enterprise Art Marketplace Platform
 * Main Application Entry Point
 */
@SpringBootApplication
@EnableCaching
@EnableJpaAuditing
@EnableAsync
@EnableScheduling
public class ChrisEpicArtsApplication {

    public static void main(String[] args) {
        SpringApplication.run(ChrisEpicArtsApplication.class, args);
    }
}

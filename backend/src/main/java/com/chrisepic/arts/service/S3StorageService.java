package com.chrisepic.arts.service;

import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.model.ObjectMetadata;
import com.amazonaws.services.s3.model.PutObjectRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class S3StorageService {

    private final AmazonS3 s3Client;

    @Value("${aws.s3.bucket:chrisepic-arts-bucket}")
    private String bucketName;

    public String uploadFile(MultipartFile file) {
        String originalFilename = file.getOriginalFilename();
        String extension = originalFilename != null && originalFilename.contains(".") 
                ? originalFilename.substring(originalFilename.lastIndexOf(".")) 
                : "";
                
        String fileKey = "artworks/" + UUID.randomUUID().toString() + extension;

        ObjectMetadata metadata = new ObjectMetadata();
        metadata.setContentType(file.getContentType());
        metadata.setContentLength(file.getSize());

        try {
            log.info("Uploading file to S3 bucket {} with key {}", bucketName, fileKey);
            s3Client.putObject(new PutObjectRequest(bucketName, fileKey, file.getInputStream(), metadata));
            
            // Assuming the bucket is public or we return the S3 URL format
            return s3Client.getUrl(bucketName, fileKey).toString();
        } catch (Exception e) {
            log.error("Error occurred while uploading file to S3", e);
            throw new RuntimeException("Failed to upload file to S3: " + e.getMessage());
        }
    }
}

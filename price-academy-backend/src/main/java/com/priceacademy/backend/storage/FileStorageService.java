package com.priceacademy.backend.storage;

import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {

    String uploadTeacherImage(MultipartFile file);

    void deleteTeacherImage(String imageUrl);

    String uploadStudentSuccessStudentImage(MultipartFile file);

    String uploadStudentSuccessAchievementImage(MultipartFile file);

    StoredImage getImage(String objectKey);
}

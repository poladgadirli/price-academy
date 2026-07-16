package com.priceacademy.backend.storage;

import io.minio.BucketExistsArgs;
import io.minio.MakeBucketArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import io.minio.RemoveObjectArgs;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MinioFileStorageService implements FileStorageService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/jpeg",
            "image/png",
            "image/webp"
    );

    private final MinioClient minioClient;

    @Value("${minio.teacher-bucket}")
    private String teacherBucket;

    @Value("${minio.public-url}")
    private String publicUrl;

    @Override
    public String uploadTeacherImage(MultipartFile file) {
        validateFile(file);

        try {
            ensureBucketExists(teacherBucket);

            String objectName = "teachers/" + UUID.randomUUID() + getFileExtension(file.getOriginalFilename());

            minioClient.putObject(
                    PutObjectArgs.builder()
                            .bucket(teacherBucket)
                            .object(objectName)
                            .stream(file.getInputStream(), file.getSize(), -1)
                            .contentType(file.getContentType())
                            .build()
            );

            return publicUrl + "/" + teacherBucket + "/" + objectName;
        } catch (Exception exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Müəllim şəklini yükləmək mümkün olmadı."
            );
        }
    }

    @Override
    public void deleteTeacherImage(String imageUrl) {
        if (imageUrl == null || imageUrl.isBlank()) {
            return;
        }

        String bucketUrlPrefix = publicUrl + "/" + teacherBucket + "/";
        if (!imageUrl.startsWith(bucketUrlPrefix)) {
            return;
        }

        String objectName = imageUrl.substring(bucketUrlPrefix.length());
        if (objectName.isBlank() || !objectName.startsWith("teachers/")) {
            return;
        }

        try {
            minioClient.removeObject(
                    RemoveObjectArgs.builder()
                            .bucket(teacherBucket)
                            .object(objectName)
                            .build()
            );
        } catch (Exception exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Müəllim şəklini silmək mümkün olmadı."
            );
        }
    }

    @Override
    public String uploadStudentSuccessStudentImage(MultipartFile file) {
        return uploadImage(file, "student-success/students/");
    }

    @Override
    public String uploadStudentSuccessAchievementImage(MultipartFile file) {
        return uploadImage(file, "student-success/achievements/");
    }

    private String uploadImage(MultipartFile file, String objectPrefix) {
        validateFile(file);

        try {
            ensureBucketExists(teacherBucket);
            String objectName = objectPrefix + UUID.randomUUID() + getFileExtension(file.getOriginalFilename());

            minioClient.putObject(
                    PutObjectArgs.builder()
                            .bucket(teacherBucket)
                            .object(objectName)
                            .stream(file.getInputStream(), file.getSize(), -1)
                            .contentType(file.getContentType())
                            .build()
            );

            return publicUrl + "/" + teacherBucket + "/" + objectName;
        } catch (Exception exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Student success image could not be uploaded."
            );
        }
    }

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Müəllim şəkli seçilməlidir.");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Şəklin ölçüsü maksimum 5 MB ola bilər.");
        }

        if (!ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Yalnız JPEG, PNG və WEBP şəkilləri qəbul edilir."
            );
        }
    }

    private void ensureBucketExists(String bucketName) throws Exception {
        boolean exists = minioClient.bucketExists(
                BucketExistsArgs.builder()
                        .bucket(bucketName)
                        .build()
        );

        if (!exists) {
            minioClient.makeBucket(
                    MakeBucketArgs.builder()
                            .bucket(bucketName)
                            .build()
            );
        }
    }

    private String getFileExtension(String originalFilename) {
        if (originalFilename == null || !originalFilename.contains(".")) {
            return "";
        }

        return originalFilename.substring(originalFilename.lastIndexOf("."));
    }
}

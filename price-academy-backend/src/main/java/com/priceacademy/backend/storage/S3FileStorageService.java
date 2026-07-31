package com.priceacademy.backend.storage;

import com.priceacademy.backend.config.S3Properties;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import software.amazon.awssdk.core.ResponseBytes;
import software.amazon.awssdk.core.exception.SdkException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectResponse;
import software.amazon.awssdk.services.s3.model.NoSuchKeyException;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.S3Exception;

import java.net.URI;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class S3FileStorageService implements FileStorageService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;
    private static final String IMAGE_PROXY_PATH = "/api/teacher-images/";

    private static final Map<String, String> FILE_EXTENSIONS = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp"
    );

    private static final Set<String> ALLOWED_KEY_PREFIXES = Set.of(
            "teachers-",
            "student-success-students-",
            "student-success-achievements-"
    );

    private static final Pattern OBJECT_KEY_PATTERN =
            Pattern.compile("^[a-z0-9-]+-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(jpg|png|webp)$");

    private final S3Client s3Client;
    private final S3Properties properties;

    @Override
    public String uploadTeacherImage(MultipartFile file) {
        return uploadImage(file, "teachers-", "Teacher image could not be uploaded.");
    }

    @Override
    public void deleteTeacherImage(String imageUrl) {
        String objectKey = extractManagedObjectKey(imageUrl);
        if (objectKey == null || !objectKey.startsWith("teachers-")) {
            return;
        }

        try {
            s3Client.deleteObject(DeleteObjectRequest.builder()
                    .bucket(properties.getBucketName())
                    .key(objectKey)
                    .build());
        } catch (SdkException exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Teacher image could not be deleted."
            );
        }
    }

    @Override
    public String uploadStudentSuccessStudentImage(MultipartFile file) {
        return uploadImage(
                file,
                "student-success-students-",
                "Student success image could not be uploaded."
        );
    }

    @Override
    public String uploadStudentSuccessAchievementImage(MultipartFile file) {
        return uploadImage(
                file,
                "student-success-achievements-",
                "Student success image could not be uploaded."
        );
    }

    @Override
    public StoredImage getImage(String objectKey) {
        validateObjectKey(objectKey);

        try {
            ResponseBytes<GetObjectResponse> object = s3Client.getObjectAsBytes(
                    GetObjectRequest.builder()
                            .bucket(properties.getBucketName())
                            .key(objectKey)
                            .build()
            );

            String contentType = object.response().contentType();
            return new StoredImage(object.asByteArray(), contentType);
        } catch (NoSuchKeyException exception) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Image not found.");
        } catch (S3Exception exception) {
            if (exception.statusCode() == HttpStatus.NOT_FOUND.value()) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Image not found.");
            }

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Image could not be loaded."
            );
        } catch (SdkException exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Image could not be loaded."
            );
        }
    }

    private String uploadImage(MultipartFile file, String objectPrefix, String errorMessage) {
        validateFile(file);

        String contentType = file.getContentType();
        String objectKey = objectPrefix + UUID.randomUUID() + FILE_EXTENSIONS.get(contentType);

        try {
            s3Client.putObject(
                    PutObjectRequest.builder()
                            .bucket(properties.getBucketName())
                            .key(objectKey)
                            .contentType(contentType)
                            .build(),
                    RequestBody.fromInputStream(file.getInputStream(), file.getSize())
            );

            return ServletUriComponentsBuilder.fromCurrentContextPath()
                    .path(IMAGE_PROXY_PATH)
                    .path(objectKey)
                    .toUriString();
        } catch (Exception exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, errorMessage);
        }
    }

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "An image must be selected.");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image size cannot exceed 5 MB.");
        }

        if (!FILE_EXTENSIONS.containsKey(file.getContentType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only JPEG, PNG and WEBP images are accepted."
            );
        }
    }

    private String extractManagedObjectKey(String imageUrl) {
        if (imageUrl == null || imageUrl.isBlank()) {
            return null;
        }

        try {
            String path = URI.create(imageUrl).getPath();
            int proxyPathIndex = path.indexOf(IMAGE_PROXY_PATH);
            if (proxyPathIndex < 0) {
                return null;
            }

            String objectKey = path.substring(proxyPathIndex + IMAGE_PROXY_PATH.length());
            validateObjectKey(objectKey);
            return objectKey;
        } catch (IllegalArgumentException | ResponseStatusException exception) {
            return null;
        }
    }

    private void validateObjectKey(String objectKey) {
        boolean allowedPrefix = objectKey != null
                && ALLOWED_KEY_PREFIXES.stream().anyMatch(objectKey::startsWith);

        if (!allowedPrefix || !OBJECT_KEY_PATTERN.matcher(objectKey).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid image key.");
        }
    }
}

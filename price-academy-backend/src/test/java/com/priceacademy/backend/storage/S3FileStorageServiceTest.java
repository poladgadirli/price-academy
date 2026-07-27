package com.priceacademy.backend.storage;

import com.priceacademy.backend.config.S3Config;
import com.priceacademy.backend.config.S3Properties;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.core.ResponseBytes;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectResponse;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class S3FileStorageServiceTest {

    @Mock
    private S3Client s3Client;

    private S3Properties properties;
    private S3FileStorageService service;

    @BeforeEach
    void setUp() {
        properties = new S3Properties();
        properties.setEndpoint("https://storage.example.com");
        properties.setAccessKey("access-key");
        properties.setSecretKey("secret-key");
        properties.setBucketName("teacher-images");
        properties.setRegion("auto");
        service = new S3FileStorageService(s3Client, properties);

        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setScheme("https");
        request.setServerName("backend.example.com");
        request.setServerPort(443);
        RequestContextHolder.setRequestAttributes(new ServletRequestAttributes(request));
    }

    @AfterEach
    void tearDown() {
        RequestContextHolder.resetRequestAttributes();
    }

    @Test
    void s3ClientCanBeCreatedWithRailwayStyleConfiguration() {
        try (S3Client configuredClient = new S3Config().s3Client(properties)) {
            assertThat(configuredClient).isNotNull();
        }
    }

    @Test
    void uploadTeacherImageStoresImageAndReturnsBackendProxyUrl() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "teacher.png",
                "image/png",
                new byte[]{1, 2, 3}
        );
        when(s3Client.putObject(any(PutObjectRequest.class), any(RequestBody.class)))
                .thenReturn(PutObjectResponse.builder().build());

        String imageUrl = service.uploadTeacherImage(file);

        ArgumentCaptor<PutObjectRequest> requestCaptor = ArgumentCaptor.forClass(PutObjectRequest.class);
        verify(s3Client).putObject(requestCaptor.capture(), any(RequestBody.class));
        assertThat(requestCaptor.getValue().bucket()).isEqualTo("teacher-images");
        assertThat(requestCaptor.getValue().key())
                .matches("teachers-[0-9a-f-]{36}\\.png");
        assertThat(requestCaptor.getValue().contentType()).isEqualTo("image/png");
        assertThat(imageUrl)
                .matches("https://backend\\.example\\.com/api/teacher-images/teachers-[0-9a-f-]{36}\\.png");
    }

    @Test
    void uploadRejectsEmptyFilesBeforeCallingS3() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "teacher.png",
                "image/png",
                new byte[0]
        );

        assertThatThrownBy(() -> service.uploadTeacherImage(file))
                .isInstanceOfSatisfying(ResponseStatusException.class, exception ->
                        assertThat(exception.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST)
                );
        verify(s3Client, never()).putObject(any(PutObjectRequest.class), any(RequestBody.class));
    }

    @Test
    void getImageRejectsPathTraversalKeysBeforeCallingS3() {
        assertThatThrownBy(() -> service.getImage("../secret"))
                .isInstanceOfSatisfying(ResponseStatusException.class, exception ->
                        assertThat(exception.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST)
                );
        verify(s3Client, never()).getObjectAsBytes(any(GetObjectRequest.class));
    }

    @Test
    void getImageReturnsStoredBytesAndContentType() {
        String objectKey = "teachers-123e4567-e89b-12d3-a456-426614174000.jpg";
        byte[] content = new byte[]{4, 5, 6};
        GetObjectResponse response = GetObjectResponse.builder()
                .contentType("image/jpeg")
                .build();
        when(s3Client.getObjectAsBytes(any(GetObjectRequest.class)))
                .thenReturn(ResponseBytes.fromByteArray(response, content));

        StoredImage image = service.getImage(objectKey);

        assertThat(image.content()).containsExactly(content);
        assertThat(image.contentType()).isEqualTo("image/jpeg");
    }
}

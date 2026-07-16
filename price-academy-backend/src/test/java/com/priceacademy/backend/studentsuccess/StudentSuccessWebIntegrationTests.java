package com.priceacademy.backend.studentsuccess;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class StudentSuccessWebIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private StudentSuccessRepository repository;

    @BeforeEach
    void clearStudentSuccesses() {
        repository.deleteAll();
        repository.flush();
    }

    @Test
    void getEndpointsArePublicAndWriteEndpointsRequireAdmin() throws Exception {
        mockMvc.perform(get("/api/student-success"))
                .andExpect(status().isOk());

        mockMvc.perform(multipart("/api/student-success"))
                .andExpect(status().isForbidden());
        mockMvc.perform(put("/api/student-success/1"))
                .andExpect(status().isForbidden());
        mockMvc.perform(delete("/api/student-success/1"))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCanCreateWithoutOptionalImages() throws Exception {
        MockMultipartFile request = new MockMultipartFile(
                "request",
                "",
                MediaType.APPLICATION_JSON_VALUE,
                "{\"studentName\":\"Student\",\"title\":\"Achievement\",\"displayOrder\":1}".getBytes()
        );

        mockMvc.perform(multipart("/api/student-success")
                        .file(request)
                        .with(user("admin").roles("ADMIN")))
                .andExpect(status().isCreated());

        StudentSuccess created = repository.findTopByOrderByDisplayOrderDesc().orElseThrow();
        assertThat(created.getStudentImageUrl()).isNull();
        assertThat(created.getAchievementImageUrl()).isNull();
    }

    @Test
    void openApiDescribesMultipartRequest() throws Exception {
        String response = mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        JsonNode postContent = objectMapper.readTree(response)
                .path("paths")
                .path("/api/student-success")
                .path("post")
                .path("requestBody")
                .path("content");

        assertThat(postContent.has(MediaType.MULTIPART_FORM_DATA_VALUE)).isTrue();
    }
}

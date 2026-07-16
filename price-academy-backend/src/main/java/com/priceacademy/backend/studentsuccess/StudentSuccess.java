package com.priceacademy.backend.studentsuccess;

import com.priceacademy.backend.common.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "student_successes")
public class StudentSuccess extends BaseEntity {

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String studentName;

    @Size(max = 500)
    @Column(length = 500)
    private String studentImageUrl;

    @Size(max = 500)
    @Column(length = 500)
    private String achievementImageUrl;

    @NotBlank
    @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Size(max = 500)
    @Column(length = 500)
    private String youtubeUrl;

    @NotNull
    @Min(1)
    @Column(name = "display_order", nullable = false, unique = true)
    private Integer displayOrder;
}

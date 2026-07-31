package com.priceacademy.backend.lessonexplanation;

import com.priceacademy.backend.common.BaseEntity;
import com.priceacademy.backend.program.Program;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "lesson_explanations")
public class LessonExplanation extends BaseEntity {

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 500)
    private String youtubeUrl;

    @Column(nullable = false)
    private Integer displayOrder;

    @Column(nullable = false)
    private Boolean showOnMainPage = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "program_id", nullable = false)
    private Program program;
}
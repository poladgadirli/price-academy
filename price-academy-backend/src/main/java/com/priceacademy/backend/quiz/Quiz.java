package com.priceacademy.backend.quiz;

import com.priceacademy.backend.common.BaseEntity;
import com.priceacademy.backend.program.Program;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "quizzes")
@Getter
@Setter
public class Quiz extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "program_id", nullable = false)
    private Program program;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false, length = 500)
    private String youtubeUrl;

    @Column(nullable = false)
    private String optionA;

    @Column(nullable = false)
    private String optionB;

    @Column(nullable = false)
    private String optionC;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CorrectOption correctOption;

    @Column(length = 1000)
    private String explanation;

    @Column(nullable = false)
    private Integer displayOrder;

    @Column(nullable = false)
    private Boolean showOnMainPage = false;

    @Column(nullable = false)
    private Boolean active = true;
}

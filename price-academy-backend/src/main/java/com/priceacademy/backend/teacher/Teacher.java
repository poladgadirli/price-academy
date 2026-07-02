package com.priceacademy.backend.teacher;

import com.priceacademy.backend.common.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "teachers")
public class Teacher extends BaseEntity {

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(columnDefinition = "text")
    private String bio;

    @Column(length = 500)
    private String imageUrl;

    @Column(name = "display_order", nullable = false, unique = true)
    private Integer displayOrder = 0;
}
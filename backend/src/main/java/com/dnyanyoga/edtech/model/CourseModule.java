package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

/** One syllabus module, e.g. "Module 1: Architecture & Installation". */
@Entity
@Table(name = "course_modules")
@Getter
@Setter
@NoArgsConstructor
public class CourseModule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "course_id")
    private Course course;

    @Column(nullable = false, length = 150)
    private String title;

    private int displayOrder;

    @ElementCollection
    @CollectionTable(name = "course_module_topics", joinColumns = @JoinColumn(name = "module_id"))
    @OrderColumn(name = "position")
    private List<Highlight> topics = new ArrayList<>();

    public CourseModule(String title, int displayOrder, List<Highlight> topics) {
        this.title = title;
        this.displayOrder = displayOrder;
        this.topics = new ArrayList<>(topics);
    }
}

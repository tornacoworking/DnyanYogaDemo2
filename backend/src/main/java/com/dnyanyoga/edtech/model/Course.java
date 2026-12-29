package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** URL-friendly id, e.g. "sap-basis". Used in /courses/:slug */
    @Column(nullable = false, unique = true, length = 100)
    private String slug;

    @Column(nullable = false, length = 150)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private CourseCategory category;

    @Column(length = 255)
    private String shortDescription;

    /** e.g. "45 Days", "6 Months". Null when the client has not confirmed it yet. */
    @Column(length = 40)
    private String duration;

    /** "Weekday" / "Weekend". */
    @Column(length = 40)
    private String batchType;

    /** Free text such as "15 Dec". Managed by the client. */
    @Column(length = 40)
    private String nextBatch;

    @Column(length = 40)
    private String seatsLeft;

    @Column(length = 255)
    private String imageUrl;

    @Column(length = 255)
    private String brochureUrl;

    /** Link of the same course on the existing WordPress site (useful during migration / redirects). */
    @Column(length = 255)
    private String legacyUrl;

    @Column(columnDefinition = "TEXT")
    private String overview;

    private boolean featured;

    private int displayOrder;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    private List<CourseModule> modules = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "course_highlights", joinColumns = @JoinColumn(name = "course_id"))
    @OrderColumn(name = "position")
    private List<Highlight> highlights = new ArrayList<>();

    public void addModule(CourseModule module) {
        module.setCourse(this);
        modules.add(module);
    }
}

package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "testimonials")
@Getter
@Setter
@NoArgsConstructor
public class Testimonial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String studentName;

    /** e.g. "SAP FICO | TCS" */
    @Column(length = 150)
    private String courseAndCompany;

    @Column(nullable = false, length = 1000)
    private String quote;

    private int rating = 5;

    @Column(length = 255)
    private String photoUrl;

    @Column(length = 255)
    private String linkedinUrl;

    private int displayOrder;

    public Testimonial(String studentName, String courseAndCompany, String quote, int rating,
                       String photoUrl, String linkedinUrl, int displayOrder) {
        this.studentName = studentName;
        this.courseAndCompany = courseAndCompany;
        this.quote = quote;
        this.rating = rating;
        this.photoUrl = photoUrl;
        this.linkedinUrl = linkedinUrl;
        this.displayOrder = displayOrder;
    }
}

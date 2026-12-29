package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "enquiries", indexes = @Index(name = "idx_enquiry_created", columnList = "createdAt"))
@Getter
@Setter
@NoArgsConstructor
public class Enquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(length = 150)
    private String email;

    @Column(length = 150)
    private String course;

    @Column(length = 1000)
    private String message;

    /** Which form sent it: "hero", "contact", "course-page", "brochure"... */
    @Column(length = 40)
    private String source;

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    /** NEW -> CONTACTED -> CLOSED. Simple string so the client can extend it later. */
    @Column(nullable = false, length = 20)
    private String status = "NEW";
}

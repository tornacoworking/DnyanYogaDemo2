package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "trainers")
@Getter
@Setter
@NoArgsConstructor
public class Trainer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    /** e.g. "SAP Consultant" */
    @Column(nullable = false, length = 100)
    private String role;

    @Column(length = 40)
    private String experience;

    @Column(length = 255)
    private String photoUrl;

    private int displayOrder;

    public Trainer(String name, String role, String experience, String photoUrl, int displayOrder) {
        this.name = name;
        this.role = role;
        this.experience = experience;
        this.photoUrl = photoUrl;
        this.displayOrder = displayOrder;
    }
}

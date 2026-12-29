package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "campuses")
@Getter
@Setter
@NoArgsConstructor
public class Campus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** e.g. "Leipzig, Germany" */
    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 400)
    private String address;

    @Column(length = 255)
    private String mapUrl;

    @Column(length = 255)
    private String imageUrl;

    private int displayOrder;

    public Campus(String name, String address, String mapUrl, String imageUrl, int displayOrder) {
        this.name = name;
        this.address = address;
        this.mapUrl = mapUrl;
        this.imageUrl = imageUrl;
        this.displayOrder = displayOrder;
    }
}

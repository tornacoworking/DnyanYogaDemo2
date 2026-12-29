package com.dnyanyoga.edtech.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Headline numbers such as "10,000+ Learners Placed". */
@Entity
@Table(name = "site_stats")
@Getter
@Setter
@NoArgsConstructor
public class SiteStat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Stable identifier used by the frontend, e.g. "placed", "companies", "highest-package". */
    @Column(nullable = false, unique = true, length = 50)
    private String statKey;

    /** Display value, e.g. "10,000+" or "₹52 LPA". */
    @Column(name = "stat_value", nullable = false, length = 40)
    private String value;

    @Column(nullable = false, length = 80)
    private String label;

    private int displayOrder;

    public SiteStat(String statKey, String value, String label, int displayOrder) {
        this.statKey = statKey;
        this.value = value;
        this.label = label;
        this.displayOrder = displayOrder;
    }
}

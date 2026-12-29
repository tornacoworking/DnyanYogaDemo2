package com.dnyanyoga.edtech.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** A small "title + description" pair, reused for course highlights and syllabus topics. */
@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Highlight {

    @Column(length = 150)
    private String title;

    @Column(length = 500)
    private String description;
}

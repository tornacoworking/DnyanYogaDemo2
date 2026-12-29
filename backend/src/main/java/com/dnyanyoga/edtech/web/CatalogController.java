package com.dnyanyoga.edtech.web;

import com.dnyanyoga.edtech.dto.Dtos.*;
import com.dnyanyoga.edtech.model.CourseCategory;
import com.dnyanyoga.edtech.repository.Repositories.*;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/** Read-only public content for the marketing site. */
@RestController
@RequestMapping("/api")
@Transactional(readOnly = true)
public class CatalogController {

    private final CourseRepository courses;
    private final TrainerRepository trainers;
    private final TestimonialRepository testimonials;
    private final CampusRepository campuses;
    private final SiteStatRepository stats;

    public CatalogController(CourseRepository courses, TrainerRepository trainers,
                             TestimonialRepository testimonials, CampusRepository campuses,
                             SiteStatRepository stats) {
        this.courses = courses;
        this.trainers = trainers;
        this.testimonials = testimonials;
        this.campuses = campuses;
        this.stats = stats;
    }

    /** GET /api/courses?category=SAP&featured=true */
    @GetMapping("/courses")
    public List<CourseSummary> courses(@RequestParam(required = false) CourseCategory category,
                                       @RequestParam(required = false) Boolean featured) {
        var list = category != null
                ? courses.findByCategoryOrderByDisplayOrderAsc(category)
                : courses.findAllByOrderByDisplayOrderAsc();
        return list.stream()
                .filter(c -> featured == null || c.isFeatured() == featured)
                .map(CourseSummary::from)
                .toList();
    }

    @GetMapping("/courses/{slug}")
    public CourseDetail course(@PathVariable String slug) {
        return courses.findBySlug(slug)
                .map(CourseDetail::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
    }

    @GetMapping("/trainers")
    public List<TrainerDto> trainers() {
        return trainers.findAllByOrderByDisplayOrderAsc().stream().map(TrainerDto::from).toList();
    }

    @GetMapping("/testimonials")
    public List<TestimonialDto> testimonials() {
        return testimonials.findAllByOrderByDisplayOrderAsc().stream().map(TestimonialDto::from).toList();
    }

    @GetMapping("/campuses")
    public List<CampusDto> campuses() {
        return campuses.findAllByOrderByDisplayOrderAsc().stream().map(CampusDto::from).toList();
    }

    @GetMapping("/stats")
    public List<StatDto> stats() {
        return stats.findAllByOrderByDisplayOrderAsc().stream().map(StatDto::from).toList();
    }
}

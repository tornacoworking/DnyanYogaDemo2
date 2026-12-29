package com.dnyanyoga.edtech.repository;

import com.dnyanyoga.edtech.model.*;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/** All Spring Data repositories live here to keep the small project easy to scan. */
public final class Repositories {

    private Repositories() {}

    public interface CourseRepository extends JpaRepository<Course, Long> {
        List<Course> findAllByOrderByDisplayOrderAsc();

        List<Course> findByCategoryOrderByDisplayOrderAsc(CourseCategory category);

        List<Course> findByFeaturedTrueOrderByDisplayOrderAsc();

        @EntityGraph(attributePaths = {"highlights"})
        Optional<Course> findBySlug(String slug);
    }

    public interface TrainerRepository extends JpaRepository<Trainer, Long> {
        List<Trainer> findAllByOrderByDisplayOrderAsc();
    }

    public interface TestimonialRepository extends JpaRepository<Testimonial, Long> {
        List<Testimonial> findAllByOrderByDisplayOrderAsc();
    }

    public interface CampusRepository extends JpaRepository<Campus, Long> {
        List<Campus> findAllByOrderByDisplayOrderAsc();
    }

    public interface SiteStatRepository extends JpaRepository<SiteStat, Long> {
        List<SiteStat> findAllByOrderByDisplayOrderAsc();
    }

    public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {
        List<Enquiry> findAllByOrderByCreatedAtDesc();
    }
}

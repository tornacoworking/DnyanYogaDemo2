package com.dnyanyoga.edtech.dto;

import com.dnyanyoga.edtech.model.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.List;

/** API payloads. Entities are never returned directly. */
public final class Dtos {

    private Dtos() {}

    public record HighlightDto(String title, String description) {
        static HighlightDto from(Highlight h) {
            return new HighlightDto(h.getTitle(), h.getDescription());
        }
    }

    public record ModuleDto(String title, List<HighlightDto> topics) {
        static ModuleDto from(CourseModule m) {
            return new ModuleDto(m.getTitle(), m.getTopics().stream().map(HighlightDto::from).toList());
        }
    }

    public record CourseSummary(String slug, String title, CourseCategory category, String shortDescription,
                                String duration, String batchType, String nextBatch, String seatsLeft,
                                String imageUrl, String brochureUrl, boolean featured) {
        public static CourseSummary from(Course c) {
            return new CourseSummary(c.getSlug(), c.getTitle(), c.getCategory(), c.getShortDescription(),
                    c.getDuration(), c.getBatchType(), c.getNextBatch(), c.getSeatsLeft(),
                    c.getImageUrl(), c.getBrochureUrl(), c.isFeatured());
        }
    }

    public record CourseDetail(CourseSummary summary, String overview, List<HighlightDto> highlights,
                               List<ModuleDto> modules) {
        public static CourseDetail from(Course c) {
            return new CourseDetail(CourseSummary.from(c), c.getOverview(),
                    c.getHighlights().stream().map(HighlightDto::from).toList(),
                    c.getModules().stream().map(ModuleDto::from).toList());
        }
    }

    public record TrainerDto(String name, String role, String experience, String photoUrl) {
        public static TrainerDto from(Trainer t) {
            return new TrainerDto(t.getName(), t.getRole(), t.getExperience(), t.getPhotoUrl());
        }
    }

    public record TestimonialDto(String studentName, String courseAndCompany, String quote, int rating,
                                 String photoUrl, String linkedinUrl) {
        public static TestimonialDto from(Testimonial t) {
            return new TestimonialDto(t.getStudentName(), t.getCourseAndCompany(), t.getQuote(), t.getRating(),
                    t.getPhotoUrl(), t.getLinkedinUrl());
        }
    }

    public record CampusDto(String name, String address, String mapUrl, String imageUrl) {
        public static CampusDto from(Campus c) {
            return new CampusDto(c.getName(), c.getAddress(), c.getMapUrl(), c.getImageUrl());
        }
    }

    public record StatDto(String key, String value, String label) {
        public static StatDto from(SiteStat s) {
            return new StatDto(s.getStatKey(), s.getValue(), s.getLabel());
        }
    }

    public record EnquiryRequest(
            @NotBlank @Size(max = 100) String fullName,
            @NotBlank @Pattern(regexp = "^\\+?[0-9][0-9\\s-]{8,17}$", message = "Enter a valid phone number") String phone,
            @Email @Size(max = 150) String email,
            @Size(max = 150) String course,
            @Size(max = 1000) String message,
            @Size(max = 40) String source,
            /* Honeypot: hidden field that real users never fill. */
            String website) {}

    public record EnquiryResponse(String message) {}

    public record EnquiryAdminView(Long id, String fullName, String phone, String email, String course,
                                   String message, String source, String status, Instant createdAt) {
        public static EnquiryAdminView from(Enquiry e) {
            return new EnquiryAdminView(e.getId(), e.getFullName(), e.getPhone(), e.getEmail(), e.getCourse(),
                    e.getMessage(), e.getSource(), e.getStatus(), e.getCreatedAt());
        }
    }
}

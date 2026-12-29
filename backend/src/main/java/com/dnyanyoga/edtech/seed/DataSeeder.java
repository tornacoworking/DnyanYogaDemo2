package com.dnyanyoga.edtech.seed;

import com.dnyanyoga.edtech.model.*;
import com.dnyanyoga.edtech.repository.Repositories.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Fills an empty database with the initial site content.
 *
 * REAL content (taken from https://dnyanyoga.com): course names/URLs, SAP Basis syllabus, campus addresses.
 * PLACEHOLDER content (taken from the design mock-up, to be confirmed/replaced by the client):
 * trainers, testimonials, headline stats other than "10,000+ enrolled" and "4.8 rating", batch dates,
 * durations/batch types of the courses other than SAP Basis.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);
    private static final String LEGACY = "https://dnyanyoga.com/";

    private final CourseRepository courses;
    private final TrainerRepository trainers;
    private final TestimonialRepository testimonials;
    private final CampusRepository campuses;
    private final SiteStatRepository stats;
    private final boolean enabled;

    public DataSeeder(CourseRepository courses, TrainerRepository trainers, TestimonialRepository testimonials,
                      CampusRepository campuses, SiteStatRepository stats,
                      @Value("${app.seed.enabled:true}") boolean enabled) {
        this.courses = courses;
        this.trainers = trainers;
        this.testimonials = testimonials;
        this.campuses = campuses;
        this.stats = stats;
        this.enabled = enabled;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!enabled) return;
        if (courses.count() == 0) { seedCourses(); log.info("Seeded courses"); }
        addMissingCourses();
        addCourseImages();
        syncRealStats();
        syncLeipzigCampus();
        syncTornaCampus();
        removePuneFromTitles();
        if (trainers.count() == 0) { seedTrainers(); log.info("Seeded trainers"); }
        if (testimonials.count() == 0) { seedTestimonials(); log.info("Seeded testimonials"); }
        if (campuses.count() == 0) { seedCampuses(); log.info("Seeded campuses"); }
        if (stats.count() == 0) { seedStats(); log.info("Seeded stats"); }
    }

    // ------------------------------------------------------------------ courses

    private void seedCourses() {
        int order = 0;

        // ---- SAP: the four cards featured on the home page (design) + SAP Basis (client's page)
        courses.save(sap("sap-basis", "SAP BASIS Training", "Become an SAP System Administrator.",
                "6 Months", "Weekday", "20 Dec", "sap-basis-training-in-pune/", true, order++));
        courses.save(sap("sap-fico", "SAP FICO Training", "Master Financial Accounting with SAP.",
                "45 Days", "Weekday", "15 Dec", "sap-fico-course-in-pune-with-placement/", true, order++));
        courses.save(sap("sap-abap", "SAP ABAP Programming", "Build powerful SAP solutions.",
                "60 Days", "Weekend", "22 Dec", "sap-abap-training-in-pune-for-freshers/", true, order++));
        courses.save(sap("sap-successfactors", "SAP SuccessFactors", "Drive HR transformation.",
                "45 Days", "Weekend", "18 Dec", "sap-successfactors-training-in-pune/", true, order++));

        // ---- SAP: remaining modules from the client's navigation
        courses.save(sap("sap-hana-logistics", "SAP S/4HANA Logistics", "Learn next-gen ERP skills.",
                "60 Days", "Weekend", "20 Dec", "sap-hana-logistics-training-in-pune-with-placement/", false, order++));
        courses.save(sap("sap-mm", "SAP MM Training", "Materials management with real-time projects.",
                null, null, null, "sap-mm-training-in-pune-with-placement/", false, order++));
        courses.save(sap("sap-pp", "SAP PP Training", "Production planning and shop-floor processes.",
                null, null, null, "sap-pp-course-in-pune-with-job-assistance/", false, order++));
        courses.save(sap("sap-sd", "SAP SD Training", "Sales and distribution, order to cash.",
                null, null, null, "sap-sd-training-in-pune-with-job-guarantee/", false, order++));
        courses.save(sap("sap-scm", "SAP SCM Training", "Supply chain management with SAP.",
                null, null, null, "sap-scm-training-in-pune/", false, order++));
        courses.save(sap("sap-wm", "SAP WM Training", "Warehouse management with SAP.",
                null, null, null, "sap-wm-training-in-pune/", false, order++));
        courses.save(sap("sap-ewm", "SAP EWM Training", "Extended warehouse management.",
                null, null, null, "sap-ewm-training-in-pune/", false, order++));
        courses.save(sap("sap-pm", "SAP PM Training", "Plant maintenance with SAP.",
                null, null, null, "sap-pm-training-in-pune/", false, order++));
        courses.save(sap("sap-bw", "SAP BW on HANA Training", "Data warehousing and analytics on HANA.",
                null, null, null, "sap-bw-on-hana-training-in-pune/", false, order++));
        courses.save(sap("sap-qm", "SAP QM Training", "Quality management with SAP.",
                null, null, null, "sap-qm-training-in-pune/", false, order++));
        courses.save(sap("sap-s4hana-finance", "SAP S/4HANA Finance", "Next-generation finance on S/4HANA.",
                null, null, null, "sap-s-4hana-finance-training-in-pune/", false, order++));

        // ---- Other categories
        courses.save(other("java-full-stack", "Java Full Stack Developer", CourseCategory.FULL_STACK,
                "Java, Spring Boot, React and MySQL.", "java-full-stack-developer-course-in-pune-with-placement/", order++));
        courses.save(other("python-full-stack", "Python Full Stack Developer", CourseCategory.FULL_STACK,
                "Python, Django, React and databases.", "python-full-stack-developer-training-in-pune/", order++));
        courses.save(other("data-science-ai", "Data Science With AI", CourseCategory.DATA_AI,
                "Python, machine learning and applied AI.", "data-science-course-in-pune/", order++));
        courses.save(other("data-analyst", "Data Analyst", CourseCategory.DATA_AI,
                "SQL, Excel, Power BI and analytics projects.", "data-analyst-training-pune-job-guarantee/", order++));
        courses.save(other("power-bi", "Power BI", CourseCategory.DATA_AI,
                "Dashboards and reporting with Power BI.", "power-bi-training-in-pune/", order++));
        courses.save(other("aws-devops", "AWS with DevOps", CourseCategory.CLOUD_MORE,
                "Cloud and DevOps with real-time projects.", "aws-devops-training-in-pune-with-real-time-projects/", order++));
        courses.save(other("salesforce", "Salesforce", CourseCategory.CLOUD_MORE,
                "Salesforce admin and development.", "salesforce-training-in-pune/", order++));
        courses.save(other("digital-marketing", "Digital Marketing", CourseCategory.CLOUD_MORE,
                "SEO, ads, social media and analytics.", "digital-marketing-course-in-pune/", order++));

        enrichSapBasis();
    }

    /**
     * Courses added after the first release. Runs on every start and only inserts what is missing,
     * so existing databases get the new courses without being re-seeded.
     * MERN / MEAN are new offerings and have no page on the legacy site (no legacyUrl).
     */
    private void addMissingCourses() {
        addIfMissing("mern-full-stack", "MERN Full Stack Developer", CourseCategory.FULL_STACK,
                "MongoDB, Express, React and Node.js.", 100);
        addIfMissing("mean-full-stack", "MEAN Full Stack Developer", CourseCategory.FULL_STACK,
                "MongoDB, Express, Angular and Node.js.", 101);
    }

    /**
     * Course card images (taken from https://dnyanyoga.com, stored in frontend/public/images/courses).
     * Only fills courses that have no image yet, so images set later by the client are never overwritten.
     * MERN / MEAN banners are generated (no image on the legacy site). SAP PP/WM/EWM/PM/QM/... keep the badge fallback.
     */
    private static final List<String> COURSE_IMAGE_SLUGS = List.of(
            "data-science-ai", "data-analyst", "power-bi", "aws-devops", "java-full-stack", "python-full-stack",
            "salesforce", "digital-marketing", "sap-abap", "sap-basis", "sap-mm", "sap-sd", "sap-fico",
            "sap-successfactors", "sap-scm", "sap-bw", "mern-full-stack", "mean-full-stack");

    private void addCourseImages() {
        for (String slug : COURSE_IMAGE_SLUGS) {
            courses.findBySlug(slug).ifPresent(c -> {
                if (c.getImageUrl() == null || c.getImageUrl().isBlank()) {
                    c.setImageUrl("/images/courses/" + slug + ".webp");
                    courses.save(c);
                    log.info("Set image for course {}", slug);
                }
            });
        }
    }

    private void addIfMissing(String slug, String title, CourseCategory cat, String shortDesc, int order) {
        if (courses.findBySlug(slug).isPresent()) return;
        Course c = new Course();
        c.setSlug(slug);
        c.setTitle(title);
        c.setCategory(cat);
        c.setShortDescription(shortDesc);
        c.setFeatured(true);
        c.setDisplayOrder(order);
        courses.save(c);
        log.info("Added course {}", slug);
    }

    private Course sap(String slug, String title, String shortDesc, String duration, String batchType,
                       String nextBatch, String legacyPath, boolean featured, int order) {
        Course c = new Course();
        c.setSlug(slug);
        c.setTitle(title);
        c.setCategory(CourseCategory.SAP);
        c.setShortDescription(shortDesc);
        c.setDuration(duration);
        c.setBatchType(batchType);
        c.setNextBatch(nextBatch);
        c.setLegacyUrl(LEGACY + legacyPath);
        c.setFeatured(featured);
        c.setDisplayOrder(order);
        return c;
    }

    private Course other(String slug, String title, CourseCategory cat, String shortDesc, String legacyPath, int order) {
        Course c = new Course();
        c.setSlug(slug);
        c.setTitle(title);
        c.setCategory(cat);
        c.setShortDescription(shortDesc);
        c.setLegacyUrl(LEGACY + legacyPath);
        c.setFeatured(true);
        c.setDisplayOrder(order);
        return c;
    }

    /** Full syllabus content from https://dnyanyoga.com/sap-basis-training-in-pune/ */
    private void enrichSapBasis() {
        Course c = courses.findBySlug("sap-basis").orElseThrow();
        c.setOverview("SAP BASIS is the technical foundation that keeps an SAP landscape running securely and "
                + "reliably. This hands-on program takes you from the architecture of SAP systems to everyday "
                + "system administration, transports, security and performance tuning, so you can work as an "
                + "SAP BASIS System Administrator.");

        c.getHighlights().addAll(List.of(
                new Highlight("Assignments & Case Studies",
                        "30+ hands-on tasks: system refreshes, kernel upgrades and performance tuning."),
                new Highlight("Real-time SAP Projects & Experience Certificate",
                        "Work on a full-cycle infrastructure implementation and earn an experience certificate."),
                new Highlight("Exhaustive Course Curriculum",
                        "Covers installation, administration, security, transports, monitoring and HANA database admin."),
                new Highlight("Job Readiness Program",
                        "\"Admin-to-Architect\" roadmap with technical mock interviews, troubleshooting drills and resume optimisation.")));

        c.addModule(new CourseModule("Module 1: Architecture & Installation", 1, List.of(
                new Highlight("The Big Picture", "ERP, R/3 architecture, system landscape (DEV/QAS/PRD)."),
                new Highlight("Installation Mastery", "Hardware sizing, OS preparation, full ECC and S/4HANA installation."),
                new Highlight("Post-Installation", "SICK, STMS, SALE, SCC4."))));
        c.addModule(new CourseModule("Module 2: User & Client Administration", 2, List.of(
                new Highlight("User Management", "Master records, password policies, mass user maintenance."),
                new Highlight("Client Administration", "Client copy (Local / Remote / Export-Import), client deletion."),
                new Highlight("Security", "PFCG roles, profiles, authorization objects."))));
        c.addModule(new CourseModule("Module 3: Transport Management System (TMS)", 3, List.of(
                new Highlight("Landscape Setup", "Domain controller, virtual transport routes."),
                new Highlight("Change & Transport System (CTS)", "Create, release and import transport requests."))));
        c.addModule(new CourseModule("Module 4: System Monitoring & Performance", 4, List.of(
                new Highlight("Daily Tasks", "SM50 / SM66, SM04, SM37."),
                new Highlight("Performance Tuning", "Memory, R/3 buffers, ST22 dumps."),
                new Highlight("Database Admin", "Backups, tablespaces, HANA cockpit."))));
        courses.save(c);
    }

    // ------------------------------------------------------------------ placeholders from the design

    private void seedTrainers() {
        trainers.saveAll(List.of(
                new Trainer("Mr. Sameer Patil", "SAP Consultant", "15+ Years", null, 1),
                new Trainer("Ms. Priya Deshpande", "Full Stack Trainer", "12+ Years", null, 2),
                new Trainer("Mr. Ankit Sharma", "Data Science Expert", "10+ Years", null, 3)));
    }

    private void seedTestimonials() {
        testimonials.save(new Testimonial("Rohit Sharma", "SAP FICO | TCS",
                "Dnyanyoga's training and placement support helped me kickstart my career in SAP. Highly recommended!",
                5, null, null, 1));
    }

    // ------------------------------------------------------------------ real contact data

    private static final String LEIPZIG_ADDRESS = "43a, Riesaer Strasse, Leipzig, Germany";

    private static final String TORNA_NAME = "Torna Coworking, Baner, Pune";

    private void seedCampuses() {
        campuses.save(leipzigCampus());
        campuses.save(tornaCampus());
    }

    private Campus tornaCampus() {
        return new Campus(TORNA_NAME,
                "Torna Coworking, Row House No-4, Sri Sai Aangan, Vishweshwar Bank Lane, Baner, Pune, Maharashtra 411045. Landmark: Un School Baner",
                "https://www.google.com/maps/search/?api=1&query=Torna+Coworking+Sri+Sai+Aangan+Vishweshwar+Bank+Lane+Baner+Pune+411045",
                null, 2);
    }

    /** Adds the Torna Coworking (Baner, Pune) address to existing databases. */
    private void syncTornaCampus() {
        if (campuses.findAll().stream().noneMatch(c -> TORNA_NAME.equals(c.getName()))) {
            campuses.save(tornaCampus());
            log.info("Added Torna Coworking campus");
        }
    }

    private Campus leipzigCampus() {
        return new Campus("Leipzig, Germany", LEIPZIG_ADDRESS,
                "https://www.google.com/maps/search/?api=1&query=43a+Riesaer+Strasse+Leipzig+Germany", null, 1);
    }

    /** Replaces the old Pune campuses (from the legacy site) with the Leipzig address. Runs once: skipped when Leipzig exists. */
    private void syncLeipzigCampus() {
        boolean present = campuses.findAll().stream().anyMatch(c -> LEIPZIG_ADDRESS.equals(c.getAddress()));
        if (present) return;
        campuses.deleteAll();
        campuses.save(leipzigCampus());
        log.info("Replaced campuses with Leipzig address");
    }

    private void seedStats() {
        stats.saveAll(List.of(
                // taken from https://dnyanyoga.com (home + placements page)
                new SiteStat("placed", "5000+", "Learners Placed", 1),
                new SiteStat("companies", "5000+", "Hiring Partners", 2),
                new SiteStat("highest-package", "₹24.18 LPA", "Highest Package", 3),
                new SiteStat("alumni", "10+ Years", "Faculty Experience", 4),
                new SiteStat("trained", "10,000+", "Students Enrolled", 5),
                new SiteStat("rating", "4.8", "Google Rating", 6)));
    }

    /**
     * Replaces the design-mock placeholder numbers of existing databases with the real figures from
     * https://dnyanyoga.com. A stat is only touched while it still has the old placeholder value, so
     * numbers edited later by the client are never overwritten.
     * (Highest package = largest figure in the published placement table, 24,18,000.)
     */
    private void syncRealStats() {
        syncStat("placed", "10,000+", "5000+", "Learners Placed");
        syncStat("companies", "500+", "5000+", "Hiring Partners");
        syncStat("highest-package", "₹52 LPA", "₹24.18 LPA", "Highest Package");
        syncStat("alumni", "10,000+", "10+ Years", "Faculty Experience");
        syncStat("trained", "25,000+", "10,000+", "Students Enrolled");
    }

    /** Course titles used to end with "in Pune"; strips it from existing rows (legacy URLs are left untouched). */
    private void removePuneFromTitles() {
        courses.findAll().stream()
                .filter(c -> c.getTitle().endsWith(" in Pune"))
                .forEach(c -> {
                    c.setTitle(c.getTitle().substring(0, c.getTitle().length() - " in Pune".length()));
                    courses.save(c);
                });
    }

    private void syncStat(String key, String oldValue, String newValue, String newLabel) {
        stats.findAll().stream()
                .filter(st -> key.equals(st.getStatKey()) && oldValue.equals(st.getValue()))
                .forEach(st -> {
                    st.setValue(newValue);
                    st.setLabel(newLabel);
                    stats.save(st);
                    log.info("Updated stat {} to {}", key, newValue);
                });
    }
}

package com.dnyanyoga.edtech;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Boots the whole app on an in-memory H2 database (MySQL mode) and calls the real HTTP endpoints. */
@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = {
                "spring.datasource.url=jdbc:h2:mem:edtech;MODE=MySQL;DB_CLOSE_DELAY=-1",
                "spring.datasource.username=sa",
                "spring.datasource.password=",
                "spring.jpa.hibernate.ddl-auto=create-drop",
                "app.admin-key=test-key"
        })
class ApiIntegrationTest {

    @Autowired
    Environment env;

    private final HttpClient http = HttpClient.newHttpClient();

    private HttpResponse<String> get(String path, String... headers) throws Exception {
        var b = HttpRequest.newBuilder(URI.create("http://localhost:" + env.getProperty("local.server.port") + path));
        if (headers.length == 2) b.header(headers[0], headers[1]);
        return http.send(b.GET().build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> post(String path, String json) throws Exception {
        var req = HttpRequest.newBuilder(URI.create("http://localhost:" + env.getProperty("local.server.port") + path))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json)).build();
        return http.send(req, HttpResponse.BodyHandlers.ofString());
    }

    @Test
    void seededCoursesAreServed() throws Exception {
        var featuredSap = get("/api/courses?category=SAP&featured=true");
        assertEquals(200, featuredSap.statusCode());
        assertTrue(featuredSap.body().contains("SAP BASIS Training in Pune"));
        assertTrue(featuredSap.body().contains("SAP FICO"));
    }

    @Test
    void sapBasisDetailHasSyllabus() throws Exception {
        var res = get("/api/courses/sap-basis");
        assertEquals(200, res.statusCode());
        assertTrue(res.body().contains("Module 1: Architecture & Installation"));
        assertTrue(res.body().contains("Transport Management System (TMS)"));
        assertTrue(res.body().contains("Job Readiness Program"));
    }

    @Test
    void unknownCourseIs404() throws Exception {
        assertEquals(404, get("/api/courses/nope").statusCode());
    }

    @Test
    void campusesTrainersStatsAreServed() throws Exception {
        assertTrue(get("/api/campuses").body().contains("Baner"));
        assertTrue(get("/api/trainers").body().contains("Sameer Patil"));
        assertTrue(get("/api/stats").body().contains("Learners Placed"));
        assertTrue(get("/api/testimonials").body().contains("Rohit Sharma"));
    }

    @Test
    void enquiryIsStoredAndAdminCanReadIt() throws Exception {
        var res = post("/api/enquiries",
                "{\"fullName\":\"Asha Patil\",\"phone\":\"9876543210\",\"course\":\"SAP FICO\",\"source\":\"test\"}");
        assertEquals(201, res.statusCode());

        assertEquals(403, get("/api/admin/enquiries").statusCode());
        var admin = get("/api/admin/enquiries", "X-Admin-Key", "test-key");
        assertEquals(200, admin.statusCode());
        assertTrue(admin.body().contains("Asha Patil"));
    }

    @Test
    void invalidEnquiryIsRejectedWithFieldErrors() throws Exception {
        var res = post("/api/enquiries", "{\"fullName\":\"\",\"phone\":\"abc\"}");
        assertEquals(400, res.statusCode());
        assertTrue(res.body().contains("errors"));
    }

    @Test
    void honeypotSubmissionIsNotStored() throws Exception {
        var res = post("/api/enquiries",
                "{\"fullName\":\"Spam Bot\",\"phone\":\"9876543210\",\"website\":\"http://spam.example\"}");
        assertEquals(201, res.statusCode());
        var admin = get("/api/admin/enquiries", "X-Admin-Key", "test-key");
        assertTrue(!admin.body().contains("Spam Bot"));
    }
}

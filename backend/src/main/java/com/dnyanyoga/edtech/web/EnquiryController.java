package com.dnyanyoga.edtech.web;

import com.dnyanyoga.edtech.dto.Dtos.*;
import com.dnyanyoga.edtech.model.Enquiry;
import com.dnyanyoga.edtech.repository.Repositories.EnquiryRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.MessageDigest;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api")
public class EnquiryController {

    private static final String SUCCESS = "Thank you! Our counsellor will contact you shortly.";

    private final EnquiryRepository enquiries;
    private final String adminKey;

    public EnquiryController(EnquiryRepository enquiries, @Value("${app.admin-key:}") String adminKey) {
        this.enquiries = enquiries;
        this.adminKey = adminKey;
    }

    @PostMapping("/enquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public EnquiryResponse create(@Valid @RequestBody EnquiryRequest req) {
        // Bots fill the hidden honeypot field; pretend success but store nothing.
        if (req.website() != null && !req.website().isBlank()) {
            return new EnquiryResponse(SUCCESS);
        }
        Enquiry e = new Enquiry();
        e.setFullName(req.fullName().trim());
        e.setPhone(req.phone().trim());
        e.setEmail(blankToNull(req.email()));
        e.setCourse(blankToNull(req.course()));
        e.setMessage(blankToNull(req.message()));
        e.setSource(blankToNull(req.source()));
        enquiries.save(e);
        return new EnquiryResponse(SUCCESS);
    }

    /** Temporary lightweight admin read. Replace with real authentication (Spring Security) for the admin panel. */
    @GetMapping("/admin/enquiries")
    public List<EnquiryAdminView> list(@RequestHeader(value = "X-Admin-Key", required = false) String key) {
        if (adminKey.isBlank() || key == null
                || !MessageDigest.isEqual(adminKey.getBytes(StandardCharsets.UTF_8), key.getBytes(StandardCharsets.UTF_8))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Forbidden");
        }
        return enquiries.findAllByOrderByCreatedAtDesc().stream().map(EnquiryAdminView::from).toList();
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }
}

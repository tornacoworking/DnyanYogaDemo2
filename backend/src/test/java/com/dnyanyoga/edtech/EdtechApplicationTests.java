package com.dnyanyoga.edtech;

import com.dnyanyoga.edtech.dto.Dtos.EnquiryRequest;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Plain unit tests: no database needed. Add @SpringBootTest integration tests once a test DB exists. */
class EdtechApplicationTests {

    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test
    void validEnquiryPasses() {
        var req = new EnquiryRequest("Asha Patil", "+91 98765 43210", "asha@example.com", "SAP FICO", null, "hero", null);
        assertTrue(validator.validate(req).isEmpty());
    }

    @Test
    void enquiryNeedsNameAndValidPhone() {
        var req = new EnquiryRequest(" ", "abc", null, null, null, null, null);
        assertEquals(2, validator.validate(req).size());
    }
}

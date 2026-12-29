package com.dnyanyoga.edtech;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
// Repositories are nested interfaces inside Repositories.java, which Spring Data only scans when asked to.
@EnableJpaRepositories(considerNestedRepositories = true)
public class EdtechApplication {

    public static void main(String[] args) {
        SpringApplication.run(EdtechApplication.class, args);
    }
}

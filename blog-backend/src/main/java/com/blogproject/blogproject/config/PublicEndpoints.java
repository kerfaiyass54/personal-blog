package com.blogproject.blogproject.config;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Endpoints that can be reached without a bearer token.
 * Keep this allow-list deliberately small; feature APIs are protected by default.
 */
@Getter
@Component
public class PublicEndpoints {

    private final List<String> patterns = List.of(
            "/user",
            "/user/login",
            "/reset/**"
    );
}

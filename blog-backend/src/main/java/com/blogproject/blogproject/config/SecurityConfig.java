package com.blogproject.blogproject.config;

import com.blogproject.blogproject.filter.JwtFilter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtFilter jwtFilter;
    private final List<String> allowedOrigins;

    public SecurityConfig(
            JwtFilter jwtFilter,
            @Value("${app.cors.allowed-origins:http://localhost:4200}") String allowedOrigins
    ) {
        this.jwtFilter = jwtFilter;
        this.allowedOrigins = Arrays.stream(allowedOrigins.split(","))
                .map(String::trim)
                .filter(origin -> !origin.isEmpty())
                .toList();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                // Safe for stateless bearer-token APIs. Do not move JWTs to cookies without
                // enabling CSRF protection and configuring SameSite/secure cookie policy.
                .csrf(csrf -> csrf.disable())
                .formLogin(form -> form.disable())
                .httpBasic(basic -> basic.disable())
                .logout(logout -> logout.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/user", "/user/").permitAll()
                        .requestMatchers(HttpMethod.POST, "/user/login").permitAll()
                        .requestMatchers("/reset/**").permitAll()

                        .requestMatchers("/api/writer/**").hasRole("WRITER")
                        .requestMatchers("/api/reader/**").hasRole("READER")
                        .requestMatchers(HttpMethod.POST, "/api/articles/**", "/api/lessons/**",
                                "/api/skills/**", "/api/plans/**", "/api/flashcards/**",
                                "/api/keywords/**", "/api/skill-keywords/**").hasRole("WRITER")
                        .requestMatchers(HttpMethod.PUT, "/api/articles/**", "/api/lessons/**",
                                "/api/skills/**", "/api/plans/**", "/api/flashcards/**",
                                "/api/keywords/**", "/api/skill-keywords/**").hasRole("WRITER")
                        .requestMatchers(HttpMethod.PATCH, "/api/articles/**", "/api/lessons/**",
                                "/api/skills/**", "/api/plans/**", "/api/flashcards/**",
                                "/api/keywords/**", "/api/skill-keywords/**").hasRole("WRITER")
                        .requestMatchers(HttpMethod.DELETE, "/api/articles/**", "/api/lessons/**",
                                "/api/skills/**", "/api/plans/**", "/api/flashcards/**",
                                "/api/keywords/**", "/api/skill-keywords/**").hasRole("WRITER")
                        .anyRequest().authenticated()
                )
                .exceptionHandling(errors -> errors
                        .authenticationEntryPoint((request, response, exception) ->
                                response.sendError(401, "Authentication required"))
                        .accessDeniedHandler((request, response, exception) ->
                                response.sendError(403, "Access denied"))
                )
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(allowedOrigins);
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type", "Accept", "Origin"));
        config.setExposedHeaders(List.of("Authorization"));
        config.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}

package com.edocorat.edocorat.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Chaîne de sécurité de l'API REST : UNIQUEMENT /api/** et /media/** (sans session, sans CSRF, JWT Bearer).
 * La chaîne historique (formLogin) reste dans WebSecurityConfig, en @Order(2).
 */
@Configuration
public class ApiSecurityConfig {

    @Bean
    @Order(1)
    public SecurityFilterChain apiSecurityFilterChain(HttpSecurity http, JwtDecoder jwtDecoder) throws Exception {
        http
            .securityMatcher("/api/**", "/media/**")
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers("/api/token/", "/api/token/refresh/", "/api/confirm-email/", "/api/verify-token/",
                        "/api/register/candidat/", "/api/verify-is-prof/", "/api/login_scolarite/",
                        "/api/request-password-reset/", "/api/perform-password-reset/").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/formation-doctorale/", "/api/get-base-config/",
                        "/api/get-calendrier/", "/api/get_labo_candidat/").permitAll()
                // Photos : lisibles sans jeton (balise <img>), noms aléatoires. Les PDF exigent un jeton.
                .requestMatchers(HttpMethod.GET, "/media/photos/**").permitAll()
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o
                .bearerTokenResolver(request -> isPublic(request) ? null : DEFAULT_RESOLVER.resolve(request))
                .jwt(j -> j.decoder(jwtDecoder).jwtAuthenticationConverter(jwtAuthenticationConverter()))
                .authenticationEntryPoint(entryPoint())
                .accessDeniedHandler(deniedHandler()))
            .exceptionHandling(e -> e.authenticationEntryPoint(entryPoint()).accessDeniedHandler(deniedHandler()));
        return http.build();
    }

    private static final org.springframework.security.oauth2.server.resource.web.BearerTokenResolver DEFAULT_RESOLVER =
            new org.springframework.security.oauth2.server.resource.web.DefaultBearerTokenResolver();
    private static final java.util.Set<String> PUBLIC_PATHS = java.util.Set.of("/api/token/", "/api/token/refresh/", "/api/confirm-email/",
            "/api/verify-token/", "/api/register/candidat/", "/api/verify-is-prof/", "/api/login_scolarite/", "/api/request-password-reset/",
            "/api/perform-password-reset/");
    private static final java.util.Set<String> PUBLIC_GET_PATHS = java.util.Set.of("/api/formation-doctorale/", "/api/get-base-config/",
            "/api/get-calendrier/", "/api/get_labo_candidat/");

    /** Routes publiques : un en-tête Authorization (même expiré) y est ignoré, comme le fait l'intercepteur de l'interface sur le refresh. */
    private static boolean isPublic(jakarta.servlet.http.HttpServletRequest r) {
        String p = r.getRequestURI();
        return PUBLIC_PATHS.contains(p) || ("GET".equals(r.getMethod()) && (PUBLIC_GET_PATHS.contains(p) || p.startsWith("/media/photos/")));
    }

    /** Le claim « roles » contient déjà les autorités complètes (ROLE_CANDIDAT…). */
    private JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter granted = new JwtGrantedAuthoritiesConverter();
        granted.setAuthoritiesClaimName("roles");
        granted.setAuthorityPrefix("");
        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(granted);
        return converter;
    }

    private AuthenticationEntryPoint entryPoint() {
        return (request, response, ex) -> writeJson(response, 401, "Authentification requise ou jeton invalide.");
    }

    private AccessDeniedHandler deniedHandler() {
        return (request, response, ex) -> writeJson(response, 403, "Accès refusé.");
    }

    private static void writeJson(jakarta.servlet.http.HttpServletResponse response, int status, String message) throws java.io.IOException {
        response.setStatus(status);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE + ";charset=UTF-8");
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", status);
        body.put("detail", message);
        response.getWriter().write("{\"status\":" + status + ",\"detail\":\"" + message.replace("\"", "\\\"") + "\"}");
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource(EdocProperties props) {
        CorsConfiguration c = new CorsConfiguration();
        c.setAllowedOrigins(List.of(props.getFrontendUrl()));
        c.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        c.setAllowedHeaders(List.of("*"));
        c.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", c);
        source.registerCorsConfiguration("/media/**", c);
        return source;
    }
}

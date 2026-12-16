package com.edocorat.edocorat.service;

import java.util.Map;

/** Vérifie un ID token Google (signature, émetteur, audience, expiration, e-mail vérifié) et renvoie ses claims. */
public interface GoogleIdTokenVerifier {
    /** @throws org.springframework.security.oauth2.jwt.JwtException si le jeton est invalide */
    Map<String, Object> verify(String idToken);
}

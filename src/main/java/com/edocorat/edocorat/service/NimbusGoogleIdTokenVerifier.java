package com.edocorat.edocorat.service;

import com.edocorat.edocorat.config.EdocProperties;
import org.springframework.security.oauth2.core.*;
import org.springframework.security.oauth2.jose.jws.SignatureAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Set;

/** Clés publiques : https://www.googleapis.com/oauth2/v3/certs (récupérées et mises en cache par Nimbus). */
@Service
public class NimbusGoogleIdTokenVerifier implements GoogleIdTokenVerifier {
    private static final String CERTS = "https://www.googleapis.com/oauth2/v3/certs";
    private static final Set<String> ISSUERS = Set.of("accounts.google.com", "https://accounts.google.com");
    private final String clientId;
    private volatile JwtDecoder decoder;

    public NimbusGoogleIdTokenVerifier(EdocProperties props) { this.clientId = props.getGoogle().getClientId(); }

    private JwtDecoder decoder() {
        if (decoder == null) {
            NimbusJwtDecoder d = NimbusJwtDecoder.withJwkSetUri(CERTS).jwsAlgorithm(SignatureAlgorithm.RS256).build();
            OAuth2TokenValidator<Jwt> issuer = jwt -> ISSUERS.contains(jwt.getClaimAsString("iss")) ? OAuth2TokenValidatorResult.success()
                    : OAuth2TokenValidatorResult.failure(new OAuth2Error("invalid_token", "Émetteur invalide", null));
            OAuth2TokenValidator<Jwt> audience = jwt -> {
                List<String> aud = jwt.getAudience();
                return aud != null && aud.contains(clientId) ? OAuth2TokenValidatorResult.success()
                        : OAuth2TokenValidatorResult.failure(new OAuth2Error("invalid_token", "Audience invalide", null));
            };
            OAuth2TokenValidator<Jwt> emailVerified = jwt -> {
                Object v = jwt.getClaims().get("email_verified");
                boolean ok = Boolean.TRUE.equals(v) || "true".equals(String.valueOf(v));
                return ok && jwt.getClaimAsString("email") != null ? OAuth2TokenValidatorResult.success()
                        : OAuth2TokenValidatorResult.failure(new OAuth2Error("invalid_token", "E-mail non vérifié", null));
            };
            d.setJwtValidator(new DelegatingOAuth2TokenValidator<>(JwtValidators.createDefault(), issuer, audience, emailVerified));
            decoder = d;
        }
        return decoder;
    }

    @Override
    public Map<String, Object> verify(String idToken) { return decoder().decode(idToken).getClaims(); }
}

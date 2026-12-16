package com.edocorat.edocorat.service;

import com.edocorat.edocorat.api.ApiException;
import com.edocorat.edocorat.config.EdocProperties;
import com.edocorat.edocorat.config.JwtConfig;
import com.edocorat.edocorat.model.User;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Locale;

/** Émission et lecture des jetons : access (30 min) et refresh (1 jour), HS256. */
@Service
public class JwtService {
    private final JwtEncoder encoder;
    private final JwtDecoder refreshDecoder;
    private final EdocProperties props;

    public JwtService(JwtEncoder encoder, SecretKey key, EdocProperties props) {
        this.encoder = encoder;
        this.refreshDecoder = JwtConfig.refreshDecoder(key);
        this.props = props;
    }

    /** Groupes exposés à l'interface : « ROLE_CANDIDAT » -> « candidat ». */
    public static List<String> groupsOf(User u) {
        return u.getRoles().stream().map(r -> r.getName()).filter(n -> n != null && n.startsWith("ROLE_"))
                .map(n -> n.substring(5).toLowerCase(Locale.ROOT)).sorted().toList();
    }

    public String access(User u) {
        return encode(u, "access", Instant.now().plus(props.getJwt().getAccessMinutes(), ChronoUnit.MINUTES));
    }

    public String refresh(User u) {
        return encode(u, "refresh", Instant.now().plus(props.getJwt().getRefreshHours(), ChronoUnit.HOURS));
    }

    private String encode(User u, String type, Instant exp) {
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(String.valueOf(u.getId())).issuedAt(Instant.now()).expiresAt(exp)
                .claim("type", type)
                .claim("email", u.getEmail())
                .claim("groups", groupsOf(u))
                .claim("roles", u.getRoles().stream().map(r -> r.getName()).sorted().toList())
                .build();
        return encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
    }

    /** Valide un jeton de refresh et renvoie l'identifiant d'utilisateur. */
    public Integer userIdFromRefresh(String refreshToken) {
        try {
            return Integer.valueOf(refreshDecoder.decode(refreshToken).getSubject());
        } catch (JwtException | NumberFormatException e) {
            throw ApiException.unauthorized("Jeton de rafraîchissement invalide ou expiré.");
        }
    }
}

package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

/** Jeton à usage unique envoyé par e-mail : inscription d'un candidat ou réinitialisation du mot de passe. */
@Entity
@Table(name = "auth_email_token")
@Getter @Setter @NoArgsConstructor
public class EmailToken {
    public static final String REGISTRATION = "REGISTRATION";
    public static final String RESET = "RESET";
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, unique = true, length = 100) private String token;
    @Column(nullable = false, length = 254) private String email;
    private String nom;
    private String prenom;
    @Column(nullable = false, length = 20) private String type;
    @Column(name = "expires_at", nullable = false) private LocalDateTime expiresAt;
    @Column(nullable = false) private Boolean verified = false;
    @Column(nullable = false) private Boolean used = false;
}

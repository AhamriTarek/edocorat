package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "candidat_notification")
@Getter @Setter @NoArgsConstructor
public class Notification {
    public static final String COMMISSION = "COMMISSION";
    public static final String RESULTAT = "RESULTAT";
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String type;
    @Column(name = "created_at", nullable = false) private LocalDateTime createdAt = LocalDateTime.now();
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "candidat_id", nullable = false) private Candidat candidat;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "commission_id") private Commission commission;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "sujet_id") private Sujet sujet;
}

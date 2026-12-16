package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "professeur_examiner")
@Getter @Setter @NoArgsConstructor
public class Examiner {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String decision;
    @Column(name = "note_dossier", nullable = false) private Float noteDossier = 0f;
    @Column(name = "note_entretien", nullable = false) private Integer noteEntretien = 0;
    @Column(nullable = false) private Boolean publier = false;
    @Column(nullable = false) private Boolean valider = false;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "commission_id", nullable = false) private Commission commission;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "sujet_id", nullable = false) private Sujet sujet;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "candidat_id", nullable = false) private Candidat candidat;
}

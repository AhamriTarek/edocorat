package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "professeur_inscription", uniqueConstraints = @UniqueConstraint(columnNames = {"candidat_id", "sujet_id"}))
@Getter @Setter @NoArgsConstructor
public class Inscription {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "date_dipose_dossier") private LocalDate dateDiposeDossier;
    private String remarque;
    @Column(nullable = false) private Boolean valider = false;
    @Column(name = "path_file", length = 200) private String pathFile;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "candidat_id", nullable = false) private Candidat candidat;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "sujet_id", nullable = false) private Sujet sujet;
}

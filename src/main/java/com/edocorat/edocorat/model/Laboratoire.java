package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "professeur_laboratoire")
@Getter @Setter @NoArgsConstructor
public class Laboratoire {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "nom_laboratoire", nullable = false) private String nomLaboratoire;
    @Column(length = 2000) private String description;
    @Column(name = "path_image", length = 100) private String pathImage;
    @Column(name = "initial") private String initial;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "ced_id", nullable = false) private Ced ced;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "directeur_id") private Professeur directeur;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "etablissement_id", nullable = false) private Etablissement etablissement;
}

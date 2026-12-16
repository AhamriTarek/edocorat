package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "candidat_diplome")
@Getter @Setter @NoArgsConstructor
public class Diplome {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String intitule;
    @Column(length = 500) private String type;
    @Column(name = "date_commission", nullable = false) private LocalDate dateCommission;
    @Column(nullable = false, length = 50) private String mention;
    @Column(nullable = false) private String pays;
    @Column(nullable = false) private String etablissement;
    private String specialite;
    @Column(nullable = false) private String ville;
    @Column(nullable = false) private String province;
    @Column(name = "moyen_generale", nullable = false) private Double moyenGenerale;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "candidat_id", nullable = false) private Candidat candidat;
    @OneToMany(mappedBy = "diplome", cascade = CascadeType.ALL, orphanRemoval = true) private List<Annexe> annexes = new ArrayList<>();
}

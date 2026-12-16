package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "professeur_commission")
@Getter @Setter @NoArgsConstructor
public class Commission {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "date_commission", nullable = false) private LocalDate dateCommission;
    @Column(nullable = false) private String lieu;
    @Column(nullable = false) private LocalTime heure;
    @Column(nullable = false) private Boolean valider = false;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "labo_id", nullable = false) private Laboratoire labo;
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "professeur_commission_professeurs",
            joinColumns = @JoinColumn(name = "commission_id"), inverseJoinColumns = @JoinColumn(name = "professeur_id"))
    private Set<Professeur> professeurs = new LinkedHashSet<>();
}

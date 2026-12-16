package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "directeur_pole_calendrier")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Calendrier {
    @Id private Integer id;
    @Column(nullable = false) private String action;
    @Column(name = "date_debut", nullable = false) private LocalDate dateDebut;
    @Column(name = "date_fin", nullable = false) private LocalDate dateFin;
    @Column(nullable = false) private String pour;
}

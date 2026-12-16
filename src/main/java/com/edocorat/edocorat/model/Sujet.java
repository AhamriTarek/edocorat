package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "professeur_sujet")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Sujet {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String titre;
    private String description;
    @Column(nullable = false) private Boolean publier;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "co_directeur_id") @JsonIgnore private Professeur coDirecteur;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "formation_doctorale_id", nullable = false) @JsonIgnore 
    private FormationDoctorale formationDoctorale;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "professeur_id", nullable = false) @JsonIgnore private Professeur professeur;
    @OneToMany(mappedBy = "sujet") @JsonIgnore private List<Postuler> candidatures = new ArrayList<>();
}

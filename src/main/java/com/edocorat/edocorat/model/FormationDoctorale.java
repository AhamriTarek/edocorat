package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "professeur_formationdoctorale")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class FormationDoctorale {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "path_image") private String pathImage;
    private String initiale;
    @Column(nullable = false) private String titre;
    @Column(name = "axe_de_recherche") private String axeDeRecherche;
    @Column(name = "date_accreditation") private LocalDate dateAccreditation;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "ced_id", nullable = false) @JsonIgnore private Ced ced;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "etablissement_id", nullable = false) private Etablissement etablissement;
    @OneToMany(mappedBy = "formationDoctorale") @JsonIgnore private List<Sujet> sujets = new ArrayList<>();
}

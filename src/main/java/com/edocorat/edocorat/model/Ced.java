package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "professeur_ced")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Ced {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String description;
    @Column(name = "path_image", length = 100) private String pathImage;
    private String initiale;
    @Column(nullable = false) private String titre;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "directeur_id") @JsonIgnore private Professeur directeur;
    @OneToMany(mappedBy = "ced") @JsonIgnore private List<FormationDoctorale> formations = new ArrayList<>();
}

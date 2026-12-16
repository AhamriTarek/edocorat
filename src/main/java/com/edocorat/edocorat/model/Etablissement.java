package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "professeur_etablissement")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Etablissement {
    @Id @Column(name = "id_etablissement", length = 10) private String idEtablissement;
    @Column(name = "nom_etablissement", nullable = false, length = 255) private String nomEtablissement;
    @OneToMany(mappedBy = "etablissement") @JsonIgnore private List<Professeur> professeurs = new ArrayList<>();
    @OneToMany(mappedBy = "etablissement") @JsonIgnore private List<FormationDoctorale> formations = new ArrayList<>();
}

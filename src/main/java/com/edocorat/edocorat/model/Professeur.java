package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "professeur_professeur")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Professeur {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String cin;
    @Column(name = "tel_professeur") private String telProfesseur;
    @Column(name = "path_photo") private String pathPhoto;
    private String grade;
    @Column(name = "num_som") private String numSOM;
    @Column(name = "nombre_encadrer", nullable = false) private Integer nombreEncadrer;
    @Column(name = "nombre_proposer", nullable = false) private Integer nombreProposer;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "etablissement_id", nullable = false) private Etablissement etablissement;
    private Long laboId;
    @Column(name = "user_id", nullable = false) private Integer userId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", insertable = false, updatable = false)
    private User user;
    @OneToMany(mappedBy = "professeur") @JsonIgnore private List<Sujet> sujets = new ArrayList<>();
}

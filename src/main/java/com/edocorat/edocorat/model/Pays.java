package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "candidat_pays")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Pays {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 255) private String nom;
    @OneToMany(mappedBy = "pays") @JsonIgnore private List<Candidat> candidats = new ArrayList<>();
}

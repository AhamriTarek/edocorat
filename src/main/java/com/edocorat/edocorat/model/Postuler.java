package com.edocorat.edocorat.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "candidat_postuler", uniqueConstraints = @UniqueConstraint(columnNames = {"candidat_id", "sujet_id"}))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Postuler {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "path_file") private String pathFile;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "candidat_id", nullable = false) @JsonIgnore private Candidat candidat;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "sujet_id", nullable = false) private Sujet sujet;
}

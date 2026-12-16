package com.edocorat.edocorat.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "candidat_annexe")
@Getter @Setter @NoArgsConstructor
public class Annexe {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "type_annexe", nullable = false, length = 100) private String typeAnnexe;
    @Column(nullable = false) private String titre;
    @Column(name = "path_file", nullable = false, length = 200) private String pathFile;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "diplome_id", nullable = false) private Diplome diplome;
}

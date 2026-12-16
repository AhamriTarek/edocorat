package com.edocorat.edocorat.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "candidat_candidat")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Candidat {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, unique = true, length = 30) private String cne;
    @Column(nullable = false, length = 30) private String cin;
    @Column(name = "nom_candidat_ar") private String nomCandidatAr;
    @Column(name = "prenom_candidat_ar") private String prenomCandidatAr;
    @Column(nullable = false) private String adresse;
    @Column(name = "adresse_ar") private String adresseAr;
    private String sexe;
    @Column(name = "ville_de_naissance", nullable = false) private String villeDeNaissance;
    @Column(name = "ville_de_naissance_ar") private String villeDeNaissanceAr;
    @Column(nullable = false) private String ville;
    @Column(name = "date_de_naissance", nullable = false) private LocalDate dateDeNaissance;
    @Column(name = "type_de_handicape") private String typeDeHandiCape;
    private String academie;
    @Column(name = "tel_candidat") private String telCandidat;
    @Column(name = "path_cv") private String pathCv;
    @Column(name = "path_photo") private String pathPhoto;
    @Column(name = "etat_dossier") private Integer etatDossier;
    @Column(name = "situation_familiale") private String situationFamiliale;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "pays_id", nullable = false) private Pays pays;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "user_id", nullable = false) private User user;
    @Column(name = "fonctionaire", nullable = false) private Boolean fonctionaire;
    @OneToMany(mappedBy = "candidat") @JsonIgnore private List<Postuler> candidatures = new ArrayList<>();
}

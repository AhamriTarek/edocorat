package com.edocorat.edocorat.dto;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;
@Getter @Setter
public class CandidatRequest {
    private String cne;
    private String cin;
    private String nomCandidatAr;
    private String prenomCandidatAr;
    private String adresse;
    private String adresseAr;
    private String sexe;
    private String villeDeNaissance;
    private String villeDeNaissanceAr;
    private String ville;
    private LocalDate dateDeNaissance;
    private String typeDeHandiCape;
    private String academie;
    private String telCandidat;
    private String pathCv;
    private String pathPhoto;
    private Integer etatDossier;
    private String situationFamiliale;
    private Boolean fonctionaire;
    private Long paysId;
    private Integer userId;
}

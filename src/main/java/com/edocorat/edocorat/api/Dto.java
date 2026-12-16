package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

/** Transformations entité -> JSON, avec les noms de champs EXACTS des modèles TypeScript de l'Angular. */
public final class Dto {
    private Dto() {}
    private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("HH:mm:ss");

    public static Map<String, Object> m(Object... kv) {
        Map<String, Object> map = new LinkedHashMap<>();
        for (int i = 0; i < kv.length; i += 2) map.put((String) kv[i], kv[i + 1]);
        return map;
    }

    private static String d(LocalDate date) { return date == null ? null : date.toString(); }

    /** Professeur.ts : {id, nom, prenom} */
    public static Map<String, Object> professeur(Professeur p) {
        if (p == null) return null;
        User u = p.getUser();
        return m("id", p.getId(), "nom", u == null ? null : u.getLastName(), "prenom", u == null ? null : u.getFirstName());
    }

    /** FormationDoctorale.ts ; « ced » est l'objet {id, titre} (les écrans lisent ced.titre). */
    public static Map<String, Object> formation(FormationDoctorale f) {
        Ced c = f.getCed();
        return m("id", f.getId(),
                "ced", c == null ? null : m("id", c.getId(), "titre", c.getTitre()),
                "etablissement", f.getEtablissement() == null ? null : f.getEtablissement().getIdEtablissement(),
                "axeDeRecherche", f.getAxeDeRecherche(), "pathImage", f.getPathImage(),
                "titre", f.getTitre(), "initiale", f.getInitiale(), "dateAccreditation", d(f.getDateAccreditation()));
    }

    /** Sujet.ts */
    public static Map<String, Object> sujet(Sujet s) {
        return m("id", s.getId(), "professeur", professeur(s.getProfesseur()), "coDirecteur", professeur(s.getCoDirecteur()),
                "titre", s.getTitre(), "description", s.getDescription(),
                "formationDoctorale", formation(s.getFormationDoctorale()), "publier", s.getPublier());
    }

    /** Candidat.ts (nom, prenom, email viennent de l'utilisateur) */
    public static Map<String, Object> candidat(Candidat c) {
        User u = c.getUser();
        return m("id", c.getId(), "cne", c.getCne(), "pays", c.getPays() == null ? null : c.getPays().getNom(),
                "nom", u.getLastName(), "prenom", u.getFirstName(), "email", u.getEmail(), "cin", c.getCin(),
                "nomCandidatAr", c.getNomCandidatAr(), "prenomCandidatAr", c.getPrenomCandidatAr(),
                "adresse", c.getAdresse(), "adresseAr", c.getAdresseAr(), "sexe", c.getSexe(),
                "villeDeNaissance", c.getVilleDeNaissance(), "villeDeNaissanceAr", c.getVilleDeNaissanceAr(),
                "ville", c.getVille(), "dateDeNaissance", d(c.getDateDeNaissance()), "typeDeHandiCape", c.getTypeDeHandiCape(),
                "academie", c.getAcademie(), "telCandidat", c.getTelCandidat(), "pathCv", c.getPathCv(), "pathPhoto", c.getPathPhoto(),
                "etatDossier", c.getEtatDossier(), "situation_familiale", c.getSituationFamiliale(),
                "fonctionnaire", Boolean.TRUE.equals(c.getFonctionaire()) ? "oui" : "non");
    }

    /** Version courte d'un candidat (listes du professeur). */
    public static Map<String, Object> candidatCourt(Candidat c) {
        User u = c.getUser();
        return m("id", c.getId(), "cne", c.getCne(), "nom", u.getLastName(), "prenom", u.getFirstName(), "email", u.getEmail(),
                "pathPhoto", c.getPathPhoto());
    }

    public static Map<String, Object> annexe(Annexe a) {
        return m("typeAnnexe", a.getTypeAnnexe(), "titre", a.getTitre(), "pathFile", a.getPathFile());
    }

    /** Diplome.ts */
    public static Map<String, Object> diplome(Diplome x) {
        return m("id", x.getId(), "intitule", x.getIntitule(), "type", x.getType(), "dateCommission", d(x.getDateCommission()),
                "mention", x.getMention(), "pays", x.getPays(), "etablissement", x.getEtablissement(), "specialite", x.getSpecialite(),
                "ville", x.getVille(), "province", x.getProvince(), "moyen_generale", x.getMoyenGenerale(),
                "annexes", x.getAnnexes().stream().map(Dto::annexe).toList());
    }

    /** Postuler.ts */
    public static Map<String, Object> postuler(Postuler p) {
        return m("id", p.getId(), "pathFile", p.getPathFile(), "sujet", sujet(p.getSujet()), "candidat", candidatCourt(p.getCandidat()));
    }

    /** Commission.ts ; « sujets » = sujets examinés dans la commission. */
    public static Map<String, Object> commission(Commission c, List<Sujet> sujets) {
        return m("id", c.getId(), "dateCommission", d(c.getDateCommission()), "heure", c.getHeure().format(TIME),
                "valider", c.getValider(), "lieu", c.getLieu(), "labo", c.getLabo() == null ? null : c.getLabo().getId(),
                "participants", c.getProfesseurs().stream().map(Dto::professeur).toList(),
                "sujets", sujets.stream().map(Dto::sujet).toList());
    }

    /** Examiner.ts */
    public static Map<String, Object> examiner(Examiner e) {
        return m("id", e.getId(), "sujet", sujet(e.getSujet()), "cne", e.getCandidat().getCne(), "noteDossier", e.getNoteDossier(),
                "noteEntretien", e.getNoteEntretien(), "decision", e.getDecision(), "commission", e.getCommission().getId(),
                "candidat", candidatCourt(e.getCandidat()), "publier", e.getPublier(), "valider", e.getValider());
    }

    /** Inscription.ts */
    public static Map<String, Object> inscription(Inscription i) {
        return m("id", i.getId(), "candidat", candidatCourt(i.getCandidat()), "sujet", sujet(i.getSujet()),
                "dateDiposeDossier", d(i.getDateDiposeDossier()), "remarque", i.getRemarque(), "valider", i.getValider(), "pathFile", i.getPathFile());
    }

    /** Notification.ts (+ « selected » : le candidat s'est déjà inscrit sur ce sujet) */
    public static Map<String, Object> notification(Notification n, List<Sujet> sujetsCommission, boolean selected) {
        Commission c = n.getCommission();
        return m("id", n.getId(), "commission", c == null ? null : commission(c, sujetsCommission),
                "sujet", n.getSujet() == null ? null : sujet(n.getSujet()), "type", n.getType(), "selected", selected);
    }
}

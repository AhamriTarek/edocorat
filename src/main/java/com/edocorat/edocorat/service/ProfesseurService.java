package com.edocorat.edocorat.service;

import com.edocorat.edocorat.api.ApiException;
import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

/** Règles métier de l'espace professeur. */
@Service
public class ProfesseurService {
    /** ExaminerEnum.ts */
    public static final Set<String> DECISIONS = Set.of("Liste principale", "Liste d'attente", "Rejeter", "Absent");

    private final SujetRepository sujets;
    private final ProfesseurRepository professeurs;
    private final FormationDoctoraleRepository formations;
    private final CommissionRepository commissions;
    private final ExaminerRepository examiners;
    private final NotificationRepository notifications;
    private final MailService mail;

    public ProfesseurService(SujetRepository sujets, ProfesseurRepository professeurs, FormationDoctoraleRepository formations,
                             CommissionRepository commissions, ExaminerRepository examiners, NotificationRepository notifications, MailService mail) {
        this.sujets = sujets; this.professeurs = professeurs; this.formations = formations;
        this.commissions = commissions; this.examiners = examiners; this.notifications = notifications; this.mail = mail;
    }

    private static String s(Object o) { return o == null ? "" : String.valueOf(o).trim(); }

    // ------------------------------------------------------------------ sujets
    private Sujet fill(Sujet sujet, Professeur prof, Map<String, Object> b) {
        Map<String, String> errors = new LinkedHashMap<>();
        String titre = s(b.get("titre")), description = s(b.get("description"));
        if (titre.isEmpty()) errors.put("titre", "Le titre est obligatoire.");
        else if (titre.length() > 255) errors.put("titre", "Le titre ne doit pas dépasser 255 caractères.");
        if (description.length() > 255) errors.put("description", "La description ne doit pas dépasser 255 caractères.");
        FormationDoctorale fd = null;
        if (s(b.get("formationDoctoraleId")).isEmpty()) errors.put("formationDoctoraleId", "La formation doctorale est obligatoire.");
        else fd = parseId(b.get("formationDoctoraleId")).flatMap(formations::findById).orElse(null);
        if (fd == null && !errors.containsKey("formationDoctoraleId")) errors.put("formationDoctoraleId", "Formation doctorale inconnue.");
        Professeur co = null;
        if (!s(b.get("coDirecteurId")).isEmpty()) {
            co = parseId(b.get("coDirecteurId")).flatMap(professeurs::findById).orElse(null);
            if (co == null) errors.put("coDirecteurId", "Co-directeur inconnu.");
            else if (co.getId().equals(prof.getId())) errors.put("coDirecteurId", "Le co-directeur doit être un autre professeur.");
        }
        if (!errors.isEmpty()) throw new ApiException(HttpStatus.BAD_REQUEST, "Données invalides.", "validation_error", errors);
        sujet.setTitre(titre);
        sujet.setDescription(description.isEmpty() ? null : description);
        sujet.setFormationDoctorale(fd);
        sujet.setCoDirecteur(co);
        return sujet;
    }

    private static Optional<Long> parseId(Object o) {
        try { return Optional.of(Long.parseLong(s(o))); } catch (NumberFormatException e) { return Optional.empty(); }
    }

    @Transactional
    public Sujet createSujet(Professeur prof, Map<String, Object> body) {
        Sujet sujet = new Sujet();
        sujet.setProfesseur(prof);
        sujet.setPublier(false);
        fill(sujet, prof, body);
        sujet = sujets.save(sujet);
        prof.setNombreProposer(prof.getNombreProposer() + 1);
        professeurs.save(prof);
        return sujet;
    }

    @Transactional
    public Sujet updateSujet(Professeur prof, Long id, Map<String, Object> body) {
        Sujet sujet = sujets.findByIdAndProfesseur(id, prof).orElseThrow(() -> ApiException.notFound("Sujet introuvable."));
        return sujets.save(fill(sujet, prof, body));
    }

    @Transactional
    public void deleteSujet(Professeur prof, Long id) {
        Sujet sujet = sujets.findByIdAndProfesseur(id, prof).orElseThrow(() -> ApiException.notFound("Sujet introuvable."));
        if (!sujet.getCandidatures().isEmpty() || !examiners.findBySujetOrderById(sujet).isEmpty()) {
            throw ApiException.conflict("Ce sujet a déjà des candidatures : il ne peut plus être supprimé.", "sujet_in_use");
        }
        sujets.delete(sujet);
        prof.setNombreProposer(Math.max(0, prof.getNombreProposer() - 1));
        professeurs.save(prof);
    }

    // ------------------------------------------------------------------ examiner
    /** Met à jour notes / décision d'un candidat, uniquement dans une commission dont le professeur est membre. */
    @Transactional
    public Examiner updateExaminer(Professeur prof, Long id, Map<String, Object> b) {
        Examiner e = examiners.findById(id).orElseThrow(() -> ApiException.notFound("Résultat introuvable."));
        if (!commissions.isMembre(e.getCommission().getId(), prof)) throw ApiException.forbidden("Vous n'êtes pas membre de cette commission.");
        Map<String, String> errors = new LinkedHashMap<>();
        if (b.containsKey("noteDossier")) {
            try { float v = Float.parseFloat(s(b.get("noteDossier"))); if (v < 0 || v > 20) errors.put("noteDossier", "La note doit être comprise entre 0 et 20."); else e.setNoteDossier(v); }
            catch (NumberFormatException ex) { errors.put("noteDossier", "Nombre invalide."); }
        }
        if (b.containsKey("noteEntretien")) {
            try { int v = Integer.parseInt(s(b.get("noteEntretien"))); if (v < 0 || v > 20) errors.put("noteEntretien", "La note doit être comprise entre 0 et 20."); else e.setNoteEntretien(v); }
            catch (NumberFormatException ex) { errors.put("noteEntretien", "Entier invalide."); }
        }
        if (b.containsKey("decision")) {
            String d = s(b.get("decision"));
            if (d.isEmpty()) e.setDecision(null);
            else if (!DECISIONS.contains(d)) errors.put("decision", "Décision inconnue.");
            else e.setDecision(d);
        }
        if (b.containsKey("valider")) e.setValider(Boolean.parseBoolean(s(b.get("valider"))));
        if (!errors.isEmpty()) throw new ApiException(HttpStatus.BAD_REQUEST, "Données invalides.", "validation_error", errors);
        return examiners.save(e);
    }

    /** Notifie les candidats d'une commission : convocation (COMMISSION) ou résultat (RESULTAT). Renvoie le nombre de notifications créées. */
    @Transactional
    public int notifier(Professeur prof, Long commissionId, String type) {
        Commission c = commissions.findById(commissionId).orElseThrow(() -> ApiException.notFound("Commission introuvable."));
        if (!commissions.isMembre(commissionId, prof)) throw ApiException.forbidden("Vous n'êtes pas membre de cette commission.");
        if (!Notification.COMMISSION.equals(type) && !Notification.RESULTAT.equals(type)) {
            throw ApiException.badRequest("Type de notification inconnu (COMMISSION ou RESULTAT).");
        }
        int created = 0;
        for (Examiner e : examiners.findByCommissionOrderById(c)) {
            if (Notification.RESULTAT.equals(type)) {
                if (e.getDecision() == null) continue;
                e.setPublier(true);
            }
            if (notifications.existsByCandidatAndCommissionAndSujetAndType(e.getCandidat(), c, e.getSujet(), type)) continue;
            Notification n = new Notification();
            n.setType(type); n.setCandidat(e.getCandidat()); n.setCommission(c); n.setSujet(e.getSujet());
            notifications.save(n);
            created++;
            String body = Notification.COMMISSION.equals(type)
                    ? "Vous êtes convoqué(e) à un entretien pour le sujet « " + e.getSujet().getTitre() + " » le " + c.getDateCommission()
                        + " à " + c.getHeure() + ", lieu : " + c.getLieu() + "."
                    : "Le résultat de votre candidature au sujet « " + e.getSujet().getTitre() + " » est disponible : " + e.getDecision() + ".";
            mail.send(e.getCandidat().getUser().getEmail(), "eDoctorat — " + (Notification.COMMISSION.equals(type) ? "convocation à l'entretien" : "résultat"), body);
        }
        return created;
    }

    /** Un professeur accède à un sujet pour le PV : le sien (directeur ou co-directeur) ou celui d'une de ses commissions. */
    public Sujet sujetPourPv(Professeur prof, Long id) {
        Sujet s = sujets.findById(id).orElseThrow(() -> ApiException.notFound("Sujet introuvable."));
        boolean proprietaire = s.getProfesseur().getId().equals(prof.getId()) || (s.getCoDirecteur() != null && s.getCoDirecteur().getId().equals(prof.getId()));
        if (!proprietaire && !examiners.existsSujetInCommissionOf(s, prof)) throw ApiException.forbidden("Accès refusé à ce sujet.");
        return s;
    }

    public List<Sujet> sujetsDeCommission(Commission c) {
        return examiners.findByCommissionOrderById(c).stream().map(Examiner::getSujet).distinct().toList();
    }
}

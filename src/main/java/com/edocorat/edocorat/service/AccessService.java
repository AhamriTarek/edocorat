package com.edocorat.edocorat.service;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import org.springframework.stereotype.Service;

/** Règles d'accès aux données d'un candidat. */
@Service
public class AccessService {
    private final PostulerRepository postulers;
    private final ExaminerRepository examiners;
    private final CandidatRepository candidats;
    private final ProfesseurRepository professeurs;

    public AccessService(PostulerRepository postulers, ExaminerRepository examiners, CandidatRepository candidats, ProfesseurRepository professeurs) {
        this.postulers = postulers; this.examiners = examiners; this.candidats = candidats; this.professeurs = professeurs;
    }

    /** Un professeur voit un candidat s'il a postulé à l'un de SES sujets (directeur ou co-directeur) ou s'il est dans une de SES commissions. */
    public boolean professeurPeutVoir(Professeur prof, Candidat cand) {
        return postulers.existsCandidatForProfesseur(cand, prof) || examiners.existsCandidatInCommissionOf(cand, prof);
    }

    public boolean isAdmin(User u) {
        return u.getRoles().stream().anyMatch(r -> "ROLE_ADMIN".equals(r.getName()));
    }

    /** Candidat lui-même, administrateur, ou professeur concerné. */
    public boolean peutVoirCandidat(User u, Candidat cand) {
        if (cand.getUser().getId().equals(u.getId()) || isAdmin(u)) return true;
        return professeurs.findByUserId(u.getId()).map(p -> professeurPeutVoir(p, cand)).orElse(false);
    }
}

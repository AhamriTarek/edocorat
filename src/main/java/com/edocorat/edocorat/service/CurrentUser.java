package com.edocorat.edocorat.service;

import com.edocorat.edocorat.api.ApiException;
import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

/** Utilisateur, candidat ou professeur correspondant au jeton de la requête courante. */
@Component
public class CurrentUser {
    private final UserRepository users;
    private final CandidatRepository candidats;
    private final ProfesseurRepository professeurs;

    public CurrentUser(UserRepository users, CandidatRepository candidats, ProfesseurRepository professeurs) {
        this.users = users; this.candidats = candidats; this.professeurs = professeurs;
    }

    public User user() {
        Authentication a = SecurityContextHolder.getContext().getAuthentication();
        if (a == null || !(a.getPrincipal() instanceof Jwt jwt)) throw ApiException.unauthorized("Authentification requise.");
        return users.findById(Integer.valueOf(jwt.getSubject())).orElseThrow(() -> ApiException.unauthorized("Utilisateur introuvable."));
    }

    public Candidat candidat() {
        return candidats.findByUser(user()).orElseThrow(() -> ApiException.forbidden("Aucune fiche candidat pour cet utilisateur."));
    }

    public Professeur professeur() {
        return professeurs.findByUserId(user().getId()).orElseThrow(() -> ApiException.forbidden("Aucune fiche professeur pour cet utilisateur."));
    }
}

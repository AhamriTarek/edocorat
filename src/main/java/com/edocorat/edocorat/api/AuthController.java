package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import com.edocorat.edocorat.service.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import static com.edocorat.edocorat.api.Dto.m;

/** /api/token/, /api/token/refresh/, /api/get-user-info/, /api/verify-is-prof/ */
@RestController
@RequestMapping("/api")
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final CurrentUser current;
    private final CandidatRepository candidats;
    private final ProfesseurRepository professeurs;
    private final GoogleIdTokenVerifier google;

    public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwt, CurrentUser current,
                          CandidatRepository candidats, ProfesseurRepository professeurs, GoogleIdTokenVerifier google) {
        this.users = users; this.encoder = encoder; this.jwt = jwt; this.current = current;
        this.candidats = candidats; this.professeurs = professeurs; this.google = google;
    }

    /** Corps : {username|email, password}. L'Angular envoie « username » (= e-mail). */
    @PostMapping("/token/")
    @Transactional(readOnly = true)
    public Map<String, Object> token(@RequestBody Map<String, Object> body) {
        String login = str(body.get("username") != null ? body.get("username") : body.get("email"));
        String password = str(body.get("password"));
        User u = login.isEmpty() ? null : users.findByUsername(login);
        if (u == null && !login.isEmpty()) u = users.findFirstByEmailIgnoreCase(login).orElse(null);
        if (u == null || password.isEmpty() || !Boolean.TRUE.equals(u.getIsActive()) || !encoder.matches(password, u.getPassword())) {
            throw ApiException.unauthorized("Informations d'identification incorrectes fournies");
        }
        return m("access", jwt.access(u), "refresh", jwt.refresh(u));
    }

    @PostMapping("/token/refresh/")
    @Transactional(readOnly = true)
    public Map<String, Object> refresh(@RequestBody Map<String, Object> body) {
        Integer id = jwt.userIdFromRefresh(str(body.get("refresh")));
        User u = users.findById(id).filter(x -> Boolean.TRUE.equals(x.getIsActive()))
                .orElseThrow(() -> ApiException.unauthorized("Utilisateur introuvable ou désactivé."));
        return m("access", jwt.access(u));
    }

    /** UserInfo.ts : {nom, prenom, email, pathPhoto, groups, misc} */
    @GetMapping("/get-user-info/")
    @Transactional(readOnly = true)
    public Map<String, Object> userInfo() {
        User u = current.user();
        String photo = candidats.findByUser(u).map(Candidat::getPathPhoto)
                .orElseGet(() -> professeurs.findByUserId(u.getId()).map(Professeur::getPathPhoto).orElse(null));
        return m("nom", u.getLastName(), "prenom", u.getFirstName(), "email", u.getEmail(), "pathPhoto", photo,
                "groups", JwtService.groupsOf(u), "misc", null);
    }

    /** Connexion des professeurs : {token: <ID token Google>} -> AuthProf.ts */
    @PostMapping("/verify-is-prof/")
    @Transactional(readOnly = true)
    public Map<String, Object> verifyIsProf(@RequestBody Map<String, Object> body) {
        String idToken = str(body.get("token"));
        if (idToken.isEmpty()) throw ApiException.badRequest("Jeton Google manquant.");
        Map<String, Object> claims;
        try {
            claims = google.verify(idToken);
        } catch (JwtException e) {
            throw ApiException.unauthorized("Jeton Google invalide ou expiré.");
        }
        String email = String.valueOf(claims.get("email"));
        Professeur p = professeurs.findByEmail(email)
                .orElseThrow(() -> ApiException.forbidden("Aucun professeur n'existe avec le compte Google choisi."));
        User u = p.getUser();
        if (!Boolean.TRUE.equals(u.getIsActive()) || JwtService.groupsOf(u).stream().noneMatch("professeur"::equals)) {
            throw ApiException.forbidden("Ce compte n'a pas le rôle professeur.");
        }
        List<String> groups = JwtService.groupsOf(u);
        return m("email", u.getEmail(), "nom", u.getLastName(), "prenom", u.getFirstName(), "pathPhoto", p.getPathPhoto(),
                "groups", groups, "refresh", jwt.refresh(u), "access", jwt.access(u), "grade", p.getGrade(),
                "nombreProposer", p.getNombreProposer(), "nombreEncadrer", p.getNombreEncadrer());
    }

    static String str(Object o) { return o == null ? "" : String.valueOf(o).trim(); }
}

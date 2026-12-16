package com.edocorat.edocorat.service;

import com.edocorat.edocorat.api.ApiException;
import com.edocorat.edocorat.config.EdocProperties;
import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.*;
import java.util.regex.Pattern;

/** Création de compte candidat (confirm-email -> verify-token -> register) et mot de passe oublié. */
@Service
public class AccountService {
    private static final Pattern EMAIL = Pattern.compile("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");
    private final EmailTokenRepository tokens;
    private final UserRepository users;
    private final RoleRepository roles;
    private final CandidatRepository candidats;
    private final PaysRepository pays;
    private final PasswordEncoder encoder;
    private final MailService mail;
    private final EdocProperties props;
    private final SecureRandom random = new SecureRandom();

    public AccountService(EmailTokenRepository tokens, UserRepository users, RoleRepository roles, CandidatRepository candidats,
                          PaysRepository pays, PasswordEncoder encoder, MailService mail, EdocProperties props) {
        this.tokens = tokens; this.users = users; this.roles = roles; this.candidats = candidats;
        this.pays = pays; this.encoder = encoder; this.mail = mail; this.props = props;
    }

    private static String s(Object o) { return o == null ? "" : String.valueOf(o).trim(); }

    private String newToken() { byte[] b = new byte[32]; random.nextBytes(b); return Base64.getUrlEncoder().withoutPadding().encodeToString(b); }

    /** Le lien envoyé reste sur le site de l'application : une « origin » étrangère est ignorée. */
    private String safeBase(String requested, String defaultPath) {
        String front = props.getFrontendUrl();
        if (requested != null && requested.startsWith(front + "/")) return requested;
        return front + defaultPath;
    }

    @Transactional
    public void confirmEmail(Map<String, Object> body) {
        String email = s(body.get("email")).toLowerCase(Locale.ROOT), nom = s(body.get("nom")), prenom = s(body.get("prenom"));
        Map<String, String> errors = new LinkedHashMap<>();
        if (!EMAIL.matcher(email).matches()) errors.put("email", "Adresse e-mail invalide.");
        if (nom.isEmpty()) errors.put("nom", "Le nom est obligatoire.");
        if (prenom.isEmpty()) errors.put("prenom", "Le prénom est obligatoire.");
        if (!errors.isEmpty()) throw new ApiException(HttpStatus.BAD_REQUEST, "Données invalides.", "validation_error", errors);
        if (users.existsByEmailIgnoreCase(email) || users.findByUsername(email) != null) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Un compte existe déjà avec cet e-mail.", "email_exists");
        }
        EmailToken t = new EmailToken();
        t.setToken(newToken()); t.setEmail(email); t.setNom(nom); t.setPrenom(prenom); t.setType(EmailToken.REGISTRATION);
        t.setExpiresAt(LocalDateTime.now().plusHours(props.getTokenHours()));
        tokens.save(t);
        String link = safeBase(s(body.get("origin")), "/home/candidat/register") + "?token=" + t.getToken();
        mail.send(email, "eDoctorat — confirmez votre adresse e-mail",
                "Bonjour " + prenom + " " + nom + ",\nPour terminer la création de votre compte candidat, ouvrez ce lien (valable "
                        + props.getTokenHours() + " h, usage unique) :\n" + link);
    }

    /** Renvoie {nom, prenom, email}. Pour une inscription, le jeton est marqué « vérifié ». */
    @Transactional
    public Map<String, Object> verifyToken(String token) {
        EmailToken t = tokens.findByToken(token).filter(x -> !x.getUsed() && x.getExpiresAt().isAfter(LocalDateTime.now()))
                .orElseThrow(() -> ApiException.badRequest("Jeton invalide ou expiré."));
        if (EmailToken.REGISTRATION.equals(t.getType())) t.setVerified(true);
        return com.edocorat.edocorat.api.Dto.m("nom", t.getNom(), "prenom", t.getPrenom(), "email", t.getEmail());
    }

    private static final List<String> REQUIRED = List.of("email", "password", "cne", "cin", "adresse", "villeDeNaissance", "ville", "dateDeNaissance", "pays");

    @Transactional
    public void registerCandidat(Map<String, Object> b) {
        Map<String, String> errors = new LinkedHashMap<>();
        for (String f : REQUIRED) if (s(b.get(f)).isEmpty()) errors.put(f, "Ce champ est obligatoire.");
        String email = s(b.get("email")).toLowerCase(Locale.ROOT), password = s(b.get("password"));
        if (!errors.containsKey("email") && !EMAIL.matcher(email).matches()) errors.put("email", "Adresse e-mail invalide.");
        if (!errors.containsKey("password") && password.length() < 8) errors.put("password", "Le mot de passe doit contenir au moins 8 caractères.");
        LocalDate naissance = null;
        if (!errors.containsKey("dateDeNaissance")) {
            try { naissance = LocalDate.parse(s(b.get("dateDeNaissance"))); } catch (DateTimeParseException e) { errors.put("dateDeNaissance", "Date invalide (AAAA-MM-JJ)."); }
        }
        if (!errors.isEmpty()) throw new ApiException(HttpStatus.BAD_REQUEST, "Données invalides.", "validation_error", errors);

        EmailToken t = tokens.findFirstByEmailIgnoreCaseAndTypeAndVerifiedTrueAndUsedFalseOrderByIdDesc(email, EmailToken.REGISTRATION)
                .filter(x -> x.getExpiresAt().isAfter(LocalDateTime.now()))
                .orElseThrow(() -> ApiException.badRequest("Adresse e-mail non confirmée : utilisez le lien reçu par e-mail."));
        if (users.existsByEmailIgnoreCase(email) || users.findByUsername(email) != null) throw ApiException.conflict("Un compte existe déjà avec cet e-mail.", "email_exists");
        String cne = s(b.get("cne"));
        if (candidats.existsByCne(cne)) throw ApiException.conflict("Un candidat existe déjà avec ce CNE.", "cne_exists");

        User u = new User();
        u.setUsername(email); u.setEmail(email);
        u.setFirstName(s(b.get("prenom")).isEmpty() ? t.getPrenom() : s(b.get("prenom")));
        u.setLastName(s(b.get("nom")).isEmpty() ? t.getNom() : s(b.get("nom")));
        u.setPassword(encoder.encode(password));
        u.setIsSuperuser(false); u.setIsStaff(false); u.setIsActive(true); u.setDateJoined(LocalDateTime.now());
        u.getRoles().add(role("ROLE_CANDIDAT"));
        u = users.save(u);

        Candidat c = new Candidat();
        c.setUser(u); c.setCne(cne); c.setCin(s(b.get("cin")));
        c.setNomCandidatAr(nul(b.get("nomCandidatAr"))); c.setPrenomCandidatAr(nul(b.get("prenomCandidatAr")));
        c.setAdresse(s(b.get("adresse"))); c.setAdresseAr(nul(b.get("adresseAr"))); c.setSexe(nul(b.get("sexe")));
        c.setVilleDeNaissance(s(b.get("villeDeNaissance"))); c.setVilleDeNaissanceAr(nul(b.get("villeDeNaissanceAr")));
        c.setVille(s(b.get("ville"))); c.setDateDeNaissance(naissance); c.setTypeDeHandiCape(nul(b.get("typeDeHandiCape")));
        c.setTelCandidat(nul(b.get("telCandidat"))); c.setAcademie(nul(b.get("academie")));
        c.setSituationFamiliale(nul(b.get("situationfamiliale") != null ? b.get("situationfamiliale") : b.get("situation_familiale")));
        c.setFonctionaire(false); c.setEtatDossier(0);
        c.setPays(findOrCreatePays(s(b.get("pays"))));
        candidats.save(c);
        t.setUsed(true);
        tokens.save(t);
    }

    public Pays findOrCreatePays(String nom) {
        return pays.findFirstByNomIgnoreCase(nom).orElseGet(() -> { Pays p = new Pays(); p.setNom(nom); return pays.save(p); });
    }

    private Role role(String name) {
        Role r = roles.findByName(name);
        if (r == null) { r = new Role(); r.setName(name); r = roles.save(r); }
        return r;
    }

    private static String nul(Object o) { String v = s(o); return v.isEmpty() ? null : v; }

    @Transactional
    public void requestPasswordReset(Map<String, Object> body) {
        String email = s(body.get("email")).toLowerCase(Locale.ROOT);
        Optional<User> u = EMAIL.matcher(email).matches() ? users.findFirstByEmailIgnoreCase(email) : Optional.empty();
        // Réponse identique que le compte existe ou non (pas d'énumération des comptes)
        if (u.isEmpty()) return;
        EmailToken t = new EmailToken();
        t.setToken(newToken()); t.setEmail(u.get().getEmail()); t.setNom(u.get().getLastName()); t.setPrenom(u.get().getFirstName());
        t.setType(EmailToken.RESET); t.setExpiresAt(LocalDateTime.now().plusHours(props.getTokenHours()));
        tokens.save(t);
        String link = safeBase(s(body.get("redirectUrl")), "/home/candidat/perform-reset") + "?token=" + t.getToken();
        mail.send(u.get().getEmail(), "eDoctorat — réinitialisation du mot de passe",
                "Pour choisir un nouveau mot de passe, ouvrez ce lien (valable " + props.getTokenHours() + " h, usage unique) :\n" + link);
    }

    @Transactional
    public void performPasswordReset(Map<String, Object> body) {
        String password = s(body.get("password"));
        if (password.length() < 8) throw new ApiException(HttpStatus.BAD_REQUEST, "Données invalides.", "validation_error",
                Map.of("password", "Le mot de passe doit contenir au moins 8 caractères."));
        EmailToken t = tokens.findByToken(s(body.get("token")))
                .filter(x -> EmailToken.RESET.equals(x.getType()) && !x.getUsed() && x.getExpiresAt().isAfter(LocalDateTime.now()))
                .orElseThrow(() -> ApiException.badRequest("Jeton invalide ou expiré."));
        User u = users.findFirstByEmailIgnoreCase(t.getEmail()).orElseThrow(() -> ApiException.badRequest("Jeton invalide ou expiré."));
        u.setPassword(encoder.encode(password));
        users.save(u);
        t.setUsed(true);
    }
}

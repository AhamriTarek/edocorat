package com.edocorat.edocorat.service;

import com.edocorat.edocorat.api.ApiException;
import com.edocorat.edocorat.config.EdocProperties;
import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.*;

/** Règles métier de l'espace candidat. */
@Service
public class CandidatService {
    /** DiplomeType.ts */
    public static final Set<String> DIPLOME_TYPES = Set.of("baccalauréat", "diplome universitaire de technologie",
            "diplome d'études universitaires général", "diplome d'études universitaires scientifiques et techniques",
            "Brevet de Technicien Supérieur", "Diplôme de Technicien Spécialisé", "cycle ingénieur", "licence",
            "licence professionnelle", "master", "master specialise", "master en science et technique", "doctorate en medicine");
    /** MentionEnum.ts */
    public static final Set<String> MENTIONS = Set.of("passable", "assez bien", "bien", "très bien", "excellent");

    private final CandidatRepository candidats;
    private final DiplomeRepository diplomes;
    private final PostulerRepository postulers;
    private final SujetRepository sujets;
    private final NotificationRepository notifications;
    private final InscriptionRepository inscriptions;
    private final ExaminerRepository examiners;
    private final UserRepository users;
    private final AccountService accounts;
    private final FileStorageService files;
    private final EdocProperties props;

    public CandidatService(CandidatRepository candidats, DiplomeRepository diplomes, PostulerRepository postulers, SujetRepository sujets,
                           NotificationRepository notifications, InscriptionRepository inscriptions, ExaminerRepository examiners,
                           UserRepository users, AccountService accounts, FileStorageService files, EdocProperties props) {
        this.candidats = candidats; this.diplomes = diplomes; this.postulers = postulers; this.sujets = sujets;
        this.notifications = notifications; this.inscriptions = inscriptions; this.examiners = examiners;
        this.users = users; this.accounts = accounts; this.files = files; this.props = props;
    }

    private static String s(Object o) { return o == null ? "" : String.valueOf(o).trim(); }

    private ApiException invalid(Map<String, String> errors) {
        return new ApiException(HttpStatus.BAD_REQUEST, "Données invalides.", "validation_error", errors);
    }

    // ------------------------------------------------------------------ informations personnelles
    @Transactional
    public Candidat updateInfo(Candidat c, Map<String, String> p, MultipartFile photo, MultipartFile cv) {
        Map<String, String> errors = new LinkedHashMap<>();
        for (String f : List.of("cin", "cne", "adresse", "ville", "villeDeNaissance", "dateDeNaissance", "nom", "prenom", "pays")) {
            if (p.containsKey(f) && s(p.get(f)).isEmpty()) errors.put(f, "Ce champ est obligatoire.");
        }
        if (p.containsKey("cne") && !s(p.get("cne")).isEmpty() && !s(p.get("cne")).equals(c.getCne()) && candidats.existsByCne(s(p.get("cne")))) {
            throw ApiException.conflict("Un candidat existe déjà avec ce CNE.", "cne_exists");
        }
        LocalDate naissance = null;
        if (p.containsKey("dateDeNaissance") && !s(p.get("dateDeNaissance")).isEmpty()) {
            try { naissance = LocalDate.parse(s(p.get("dateDeNaissance"))); } catch (DateTimeParseException e) { errors.put("dateDeNaissance", "Date invalide (AAAA-MM-JJ)."); }
        }
        if (!errors.isEmpty()) throw invalid(errors);
        // fichiers contrôlés AVANT toute modification
        String newPhoto = photo != null && !photo.isEmpty() ? files.store(photo, "photos") : null;
        String newCv;
        try { newCv = cv != null && !cv.isEmpty() ? files.store(cv, "cv") : null; }
        catch (ApiException e) { files.deleteQuietly(newPhoto); throw e; }

        User u = c.getUser();
        if (p.containsKey("prenom")) u.setFirstName(s(p.get("prenom")));
        if (p.containsKey("nom")) u.setLastName(s(p.get("nom")));
        users.save(u);
        set(p, "cin", c::setCin); set(p, "cne", c::setCne); set(p, "adresse", c::setAdresse); set(p, "ville", c::setVille);
        set(p, "villeDeNaissance", c::setVilleDeNaissance);
        optional(p, "nomCandidatAr", c::setNomCandidatAr); optional(p, "prenomCandidatAr", c::setPrenomCandidatAr);
        optional(p, "adresseAr", c::setAdresseAr); optional(p, "sexe", c::setSexe); optional(p, "villeDeNaissanceAr", c::setVilleDeNaissanceAr);
        optional(p, "typeDeHandiCape", c::setTypeDeHandiCape); optional(p, "academie", c::setAcademie); optional(p, "telCandidat", c::setTelCandidat);
        optional(p, "situation_familiale", c::setSituationFamiliale);
        if (naissance != null) c.setDateDeNaissance(naissance);
        if (p.containsKey("fonctionnaire") && !s(p.get("fonctionnaire")).isEmpty()) {
            c.setFonctionaire(List.of("oui", "true", "1").contains(s(p.get("fonctionnaire")).toLowerCase(Locale.ROOT)));
        }
        if (p.containsKey("pays") && !s(p.get("pays")).isEmpty()) c.setPays(accounts.findOrCreatePays(s(p.get("pays"))));
        if (newPhoto != null) { files.deleteQuietly(c.getPathPhoto()); c.setPathPhoto(newPhoto); }
        if (newCv != null) { files.deleteQuietly(c.getPathCv()); c.setPathCv(newCv); }
        return candidats.save(c);
    }

    private static void set(Map<String, String> p, String key, java.util.function.Consumer<String> setter) {
        if (p.containsKey(key) && !s(p.get(key)).isEmpty()) setter.accept(s(p.get(key)));
    }
    private static void optional(Map<String, String> p, String key, java.util.function.Consumer<String> setter) {
        if (p.containsKey(key)) setter.accept(s(p.get(key)).isEmpty() ? null : s(p.get(key)));
    }

    // ------------------------------------------------------------------ parcours (diplômes)
    @Transactional
    public Diplome addDiplome(Candidat c, Map<String, String> p, MultipartFile diplomeFile, MultipartFile releveFile) {
        Map<String, String> errors = validateDiplome(p, true);
        if (diplomeFile == null || diplomeFile.isEmpty()) errors.put("diplomeFile", "Le fichier du diplôme est obligatoire.");
        if (releveFile == null || releveFile.isEmpty()) errors.put("releveFile", "Le fichier du relevé est obligatoire.");
        if (!errors.isEmpty()) throw invalid(errors);
        String type = s(p.get("type"));
        if (diplomes.findByCandidatOrderById(c).stream().anyMatch(d -> type.equals(d.getType()))) {
            throw ApiException.conflict("Ce diplôme existe déjà dans votre parcours : modifiez-le.", "diplome_exists");
        }
        String f1 = files.store(diplomeFile, "diplomes"), f2;
        try { f2 = files.store(releveFile, "diplomes"); } catch (ApiException e) { files.deleteQuietly(f1); throw e; }
        Diplome d = new Diplome();
        d.setCandidat(c);
        fill(d, p);
        d.setIntitule(s(p.get("intitule")).isEmpty() ? type : s(p.get("intitule")));
        d.setType(type);
        d.getAnnexes().add(annexe(d, "diplome", "Diplôme", f1));
        d.getAnnexes().add(annexe(d, "releve", "Relevé de notes", f2));
        return diplomes.save(d);
    }

    @Transactional
    public Diplome updateDiplome(Candidat c, Long id, Map<String, String> p, MultipartFile diplomeFile, MultipartFile releveFile) {
        Diplome d = diplomes.findByIdAndCandidat(id, c).orElseThrow(() -> ApiException.notFound("Diplôme introuvable."));
        Map<String, String> errors = validateDiplome(p, false);
        if (!errors.isEmpty()) throw invalid(errors);
        String f1 = diplomeFile != null && !diplomeFile.isEmpty() ? files.store(diplomeFile, "diplomes") : null;
        String f2;
        try { f2 = releveFile != null && !releveFile.isEmpty() ? files.store(releveFile, "diplomes") : null; }
        catch (ApiException e) { files.deleteQuietly(f1); throw e; }
        fill(d, p);
        if (f1 != null) replaceAnnexe(d, "diplome", "Diplôme", f1);
        if (f2 != null) replaceAnnexe(d, "releve", "Relevé de notes", f2);
        return diplomes.save(d);
    }

    @Transactional
    public void deleteDiplome(Candidat c, Long id) {
        Diplome d = diplomes.findByIdAndCandidat(id, c).orElseThrow(() -> ApiException.notFound("Diplôme introuvable."));
        d.getAnnexes().forEach(a -> files.deleteQuietly(a.getPathFile()));
        diplomes.delete(d);
    }

    private Map<String, String> validateDiplome(Map<String, String> p, boolean creation) {
        Map<String, String> errors = new LinkedHashMap<>();
        List<String> required = creation ? List.of("type", "dateCommission", "pays", "ville", "province", "mention", "etablissement", "moyen_generale")
                : List.of();
        for (String f : required) if (s(p.get(f)).isEmpty()) errors.put(f, "Ce champ est obligatoire.");
        for (String f : List.of("dateCommission", "pays", "ville", "province", "mention", "etablissement", "moyen_generale")) {
            if (!creation && p.containsKey(f) && s(p.get(f)).isEmpty()) errors.put(f, "Ce champ est obligatoire.");
        }
        if (!s(p.get("type")).isEmpty() && !DIPLOME_TYPES.contains(s(p.get("type")))) errors.put("type", "Type de diplôme inconnu.");
        if (!s(p.get("mention")).isEmpty() && !MENTIONS.contains(s(p.get("mention")))) errors.put("mention", "Mention inconnue.");
        if (!s(p.get("dateCommission")).isEmpty()) {
            try { LocalDate.parse(s(p.get("dateCommission"))); } catch (DateTimeParseException e) { errors.put("dateCommission", "Date invalide (AAAA-MM-JJ)."); }
        }
        if (!s(p.get("moyen_generale")).isEmpty()) {
            try {
                double v = Double.parseDouble(s(p.get("moyen_generale")));
                if (v < 0 || v > 20) errors.put("moyen_generale", "La moyenne doit être comprise entre 0 et 20.");
            } catch (NumberFormatException e) { errors.put("moyen_generale", "Nombre invalide."); }
        }
        return errors;
    }

    private void fill(Diplome d, Map<String, String> p) {
        if (!s(p.get("dateCommission")).isEmpty()) d.setDateCommission(LocalDate.parse(s(p.get("dateCommission"))));
        if (!s(p.get("mention")).isEmpty()) d.setMention(s(p.get("mention")));
        if (!s(p.get("pays")).isEmpty()) d.setPays(s(p.get("pays")));
        if (!s(p.get("etablissement")).isEmpty()) d.setEtablissement(s(p.get("etablissement")));
        if (p.containsKey("specialite")) d.setSpecialite(s(p.get("specialite")).isEmpty() ? null : s(p.get("specialite")));
        if (!s(p.get("ville")).isEmpty()) d.setVille(s(p.get("ville")));
        if (!s(p.get("province")).isEmpty()) d.setProvince(s(p.get("province")));
        if (!s(p.get("moyen_generale")).isEmpty()) d.setMoyenGenerale(Double.parseDouble(s(p.get("moyen_generale"))));
    }

    private Annexe annexe(Diplome d, String type, String titre, String path) {
        Annexe a = new Annexe(); a.setDiplome(d); a.setTypeAnnexe(type); a.setTitre(titre); a.setPathFile(path); return a;
    }

    private void replaceAnnexe(Diplome d, String type, String titre, String path) {
        d.getAnnexes().removeIf(a -> { if (type.equals(a.getTypeAnnexe())) { files.deleteQuietly(a.getPathFile()); return true; } return false; });
        d.getAnnexes().add(annexe(d, type, titre, path));
    }

    // ------------------------------------------------------------------ candidatures
    @Transactional
    public Postuler postuler(Candidat c, Long sujetId) {
        Sujet sujet = sujets.findById(sujetId).filter(x -> Boolean.TRUE.equals(x.getPublier()))
                .orElseThrow(() -> ApiException.notFound("Sujet introuvable ou non publié."));
        if (postulers.existsByCandidatAndSujet(c, sujet)) throw ApiException.conflict("Vous avez déjà postulé à ce sujet.", "already_applied");
        if (postulers.countByCandidat(c) >= props.getMaxSujets()) {
            throw ApiException.badRequest("Vous ne pouvez pas postuler à plus de " + props.getMaxSujets() + " sujets.");
        }
        Postuler p = new Postuler(); p.setCandidat(c); p.setSujet(sujet);
        return postulers.save(p);
    }

    @Transactional
    public void deletePostule(Candidat c, Long id) {
        Postuler p = postulers.findByIdAndCandidat(id, c).orElseThrow(() -> ApiException.notFound("Candidature introuvable."));
        files.deleteQuietly(p.getPathFile());
        postulers.delete(p);
    }

    @Transactional
    public Postuler updatePostule(Candidat c, Long id, MultipartFile pathFile) {
        Postuler p = postulers.findByIdAndCandidat(id, c).orElseThrow(() -> ApiException.notFound("Candidature introuvable."));
        if (pathFile != null && !pathFile.isEmpty()) {
            String path = files.store(pathFile, "postules");
            files.deleteQuietly(p.getPathFile());
            p.setPathFile(path);
        }
        return postulers.save(p);
    }

    // ------------------------------------------------------------------ inscription
    /** Inscription possible uniquement si le candidat a été accepté (« Liste principale ») sur ce sujet. */
    @Transactional
    public Inscription addInscription(Candidat c, Long sujetId) {
        Sujet sujet = sujets.findById(sujetId).orElseThrow(() -> ApiException.notFound("Sujet introuvable."));
        if (!examiners.existsByCandidatAndSujetAndDecision(c, sujet, "Liste principale")) {
            throw ApiException.forbidden("Vous n'avez pas été accepté sur ce sujet.");
        }
        if (inscriptions.existsByCandidatAndSujet(c, sujet)) throw ApiException.conflict("Vous êtes déjà inscrit sur ce sujet.", "already_registered");
        Inscription i = new Inscription();
        i.setCandidat(c); i.setSujet(sujet); i.setDateDiposeDossier(LocalDate.now()); i.setValider(false);
        return inscriptions.save(i);
    }
}

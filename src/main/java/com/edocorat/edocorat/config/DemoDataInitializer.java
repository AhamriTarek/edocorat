package com.edocorat.edocorat.config;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

/**
 * Données de DÉMONSTRATION (développement) : tout est fictif et marqué « Démo ». Idempotent : chaque élément n'est créé que
 * s'il n'existe pas. Désactivable : edoc.demo-data.enabled=false.
 */
@Component
@Order(100)
@ConditionalOnProperty(name = "edoc.demo-data.enabled", havingValue = "true")
public class DemoDataInitializer implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DemoDataInitializer.class);
    private static final String ALPHABET = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private final RoleRepository roles; private final UserRepository users; private final EtablissementRepository etablissements;
    private final CedRepository ceds; private final LaboratoireRepository labos; private final FormationDoctoraleRepository formations;
    private final ProfesseurRepository professeurs; private final SujetRepository sujets; private final CandidatRepository candidats;
    private final PaysRepository pays; private final DiplomeRepository diplomes; private final PostulerRepository postulers;
    private final CommissionRepository commissions; private final ExaminerRepository examiners; private final CalendrierRepository calendrier;
    private final PasswordEncoder encoder; private final EdocProperties props;
    private final SecureRandom random = new SecureRandom();

    public DemoDataInitializer(RoleRepository roles, UserRepository users, EtablissementRepository etablissements, CedRepository ceds,
                               LaboratoireRepository labos, FormationDoctoraleRepository formations, ProfesseurRepository professeurs,
                               SujetRepository sujets, CandidatRepository candidats, PaysRepository pays, DiplomeRepository diplomes,
                               PostulerRepository postulers, CommissionRepository commissions, ExaminerRepository examiners,
                               CalendrierRepository calendrier, PasswordEncoder encoder, EdocProperties props) {
        this.roles = roles; this.users = users; this.etablissements = etablissements; this.ceds = ceds; this.labos = labos;
        this.formations = formations; this.professeurs = professeurs; this.sujets = sujets; this.candidats = candidats; this.pays = pays;
        this.diplomes = diplomes; this.postulers = postulers; this.commissions = commissions; this.examiners = examiners;
        this.calendrier = calendrier; this.encoder = encoder; this.props = props;
    }

    @org.springframework.beans.factory.annotation.Value("${edoc.demo.professor-email:}")
    private String professorEmail = "";

    @Override
    @Transactional
    public void run(String... args) {
        Etablissement etab = etablissements.findById("DEMO1").orElseGet(() -> {
            Etablissement e = new Etablissement(); e.setIdEtablissement("DEMO1"); e.setNomEtablissement("Établissement Démo"); return etablissements.save(e); });
        Ced ced = ceds.findAll().stream().filter(c -> "CED Démo".equals(c.getTitre())).findFirst().orElseGet(() -> {
            Ced c = new Ced(); c.setTitre("CED Démo"); c.setInitiale("CEDD"); c.setDescription("Centre d'études doctorales fictif (Démo)"); return ceds.save(c); });
        List<FormationDoctorale> fds = List.of(formation("Formation Doctorale Démo 1", "FDD1", ced, etab), formation("Formation Doctorale Démo 2", "FDD2", ced, etab));

        Professeur prof = professeur(professorEmail.isBlank() ? "prof.demo@demo.local" : professorEmail, "prof.demo", "Professeur", "Démo", etab, true);
        Professeur prof2 = professeur("prof2.demo@demo.local", "prof2.demo", "Professeur 2", "Démo", etab, false);
        Laboratoire lab1 = labo("Laboratoire Démo 1", "LAB-DEMO-1", ced, etab, prof);
        Laboratoire lab2 = labo("Laboratoire Démo 2", "LAB-DEMO-2", ced, etab, prof2);
        if (prof.getLaboId() == null) { prof.setLaboId(lab1.getId()); professeurs.save(prof); }

        Sujet s1 = sujet("Sujet Démo 1 — Apprentissage automatique appliqué (fictif)", prof, fds.get(0));
        Sujet s2 = sujet("Sujet Démo 2 — Réseaux de capteurs sans fil (fictif)", prof, fds.get(0));
        Sujet s3 = sujet("Sujet Démo 3 — Modélisation numérique (fictif)", prof, fds.get(1));
        Sujet s4 = sujet("Sujet Démo 4 — Systèmes d'information (fictif)", prof2, fds.get(1));
        Sujet s5 = sujet("Sujet Démo 5 — Traitement du signal (fictif)", prof2, fds.get(0));

        Candidat c1 = candidat("candidat1@demo.local", "Candidat 1", "Démo", "DEMO000001", "DEMO-C1");
        Candidat c2 = candidat("candidat2@demo.local", "Candidat 2", "Démo", "DEMO000002", "DEMO-C2");
        postuler(c1, s1); postuler(c1, s2); postuler(c2, s1); postuler(c2, s4);
        diplome(c1); diplome(c2);

        if (commissions.findByMembre(prof).isEmpty()) {
            Commission c = new Commission();
            c.setDateCommission(LocalDate.now().plusDays(14)); c.setHeure(LocalTime.of(10, 0)); c.setLieu("Salle Démo 1"); c.setValider(true); c.setLabo(lab1);
            c.getProfesseurs().add(prof); c.getProfesseurs().add(prof2);
            c = commissions.save(c);
            Examiner e = new Examiner(); e.setCommission(c); e.setSujet(s1); e.setCandidat(c1);
            examiners.save(e);
        }
        if (calendrier.count() == 0) {
            cal(1, "Proposition des sujets (Démo)", "PROFESSEUR"); cal(2, "Dépôt des candidatures (Démo)", "PROF_ET_CANDIDAT"); cal(3, "Entretiens (Démo)", "PROF_ET_CANDIDAT");
        }
        log.info("Données de démonstration prêtes (professeur de test : {}).", prof.getUser().getEmail());
    }

    private void cal(int id, String action, String pour) {
        Calendrier c = new Calendrier(); c.setId(id); c.setAction(action); c.setPour(pour);
        c.setDateDebut(LocalDate.now().minusDays(5)); c.setDateFin(LocalDate.now().plusDays(60)); calendrier.save(c);
    }

    private FormationDoctorale formation(String titre, String initiale, Ced ced, Etablissement etab) {
        return formations.findAll().stream().filter(f -> titre.equals(f.getTitre())).findFirst().orElseGet(() -> {
            FormationDoctorale f = new FormationDoctorale(); f.setTitre(titre); f.setInitiale(initiale); f.setCed(ced); f.setEtablissement(etab);
            f.setAxeDeRecherche("Axe de recherche fictif (Démo)"); f.setDateAccreditation(LocalDate.of(2025, 9, 1)); return formations.save(f); });
    }

    private Laboratoire labo(String nom, String initial, Ced ced, Etablissement etab, Professeur dir) {
        return labos.findAll().stream().filter(l -> nom.equals(l.getNomLaboratoire())).findFirst().orElseGet(() -> {
            Laboratoire l = new Laboratoire(); l.setNomLaboratoire(nom); l.setInitial(initial); l.setCed(ced); l.setEtablissement(etab); l.setDirecteur(dir);
            l.setDescription("Laboratoire fictif (Démo)"); return labos.save(l); });
    }

    private User user(String email, String username, String prenom, String nom, String role) {
        User existing = users.findByUsername(username);
        if (existing != null) return existing;
        User u = new User(); u.setUsername(username); u.setEmail(email); u.setFirstName(prenom); u.setLastName(nom);
        String plain = randomPassword();
        u.setPassword(encoder.encode(plain));
        u.setIsSuperuser(false); u.setIsStaff(false); u.setIsActive(true); u.setDateJoined(LocalDateTime.now());
        u.getRoles().add(roles.findByName(role));
        u = users.save(u);
        if ("ROLE_CANDIDAT".equals(role)) log.warn("COMPTE DÉMO créé — identifiant : {} | mot de passe : {} (affiché une seule fois)", username, plain);
        return u;
    }

    private Professeur professeur(String email, String username, String prenom, String nom, Etablissement etab, boolean directeurFonctions) {
        User u = user(email, username, prenom, nom, "ROLE_PROFESSEUR");
        if (!u.getEmail().equalsIgnoreCase(email)) { u.setEmail(email); users.save(u); }
        return professeurs.findByUserId(u.getId()).orElseGet(() -> {
            Professeur p = new Professeur(); p.setUserId(u.getId()); p.setEtablissement(etab); p.setGrade("PES"); p.setCin("DEMO-P" + u.getId());
            p.setNombreEncadrer(0); p.setNombreProposer(0); p.setUser(u); return professeurs.save(p); });
    }

    private Sujet sujet(String titre, Professeur prof, FormationDoctorale fd) {
        return sujets.findAll().stream().filter(s -> titre.equals(s.getTitre())).findFirst().orElseGet(() -> {
            Sujet s = new Sujet(); s.setTitre(titre); s.setDescription("Description fictive (Démo)"); s.setPublier(true); s.setProfesseur(prof);
            s.setFormationDoctorale(fd); prof.setNombreProposer(prof.getNombreProposer() + 1); professeurs.save(prof); return sujets.save(s); });
    }

    private Candidat candidat(String email, String prenom, String nom, String cne, String cin) {
        User u = user(email, email, prenom, nom, "ROLE_CANDIDAT");
        return candidats.findByUser(u).orElseGet(() -> {
            Candidat c = new Candidat(); c.setUser(u); c.setCne(cne); c.setCin(cin); c.setAdresse("Adresse fictive (Démo)"); c.setVille("Fès");
            c.setVilleDeNaissance("Fès"); c.setDateDeNaissance(LocalDate.of(1998, 5, 20)); c.setSexe("m"); c.setSituationFamiliale("celebataire");
            c.setTypeDeHandiCape("aucune"); c.setFonctionaire(false); c.setEtatDossier(0);
            c.setPays(pays.findFirstByNomIgnoreCase("Morocco").orElseGet(() -> { Pays p = new Pays(); p.setNom("Morocco"); return pays.save(p); }));
            return candidats.save(c); });
    }

    private void postuler(Candidat c, Sujet s) {
        if (!postulers.existsByCandidatAndSujet(c, s)) { Postuler p = new Postuler(); p.setCandidat(c); p.setSujet(s); postulers.save(p); }
    }

    private void diplome(Candidat c) {
        if (!diplomes.findByCandidatOrderById(c).isEmpty()) return;
        String file = placeholderPdf();
        Diplome d = new Diplome(); d.setCandidat(c); d.setIntitule("baccalauréat"); d.setType("baccalauréat"); d.setDateCommission(LocalDate.of(2016, 6, 30));
        d.setMention("bien"); d.setPays("Morocco"); d.setEtablissement("Lycée Démo"); d.setSpecialite("Sciences Maths A"); d.setVille("Fès"); d.setProvince("Fès-Meknès");
        d.setMoyenGenerale(15.5);
        Annexe a = new Annexe(); a.setDiplome(d); a.setTypeAnnexe("diplome"); a.setTitre("Diplôme (Démo)"); a.setPathFile(file); d.getAnnexes().add(a);
        Annexe r = new Annexe(); r.setDiplome(d); r.setTypeAnnexe("releve"); r.setTitre("Relevé (Démo)"); r.setPathFile(file); d.getAnnexes().add(r);
        diplomes.save(d);
    }

    /** PDF minimal commun aux pièces de démonstration. */
    private String placeholderPdf() {
        try {
            Path dir = Path.of(props.getUploadsDir()).resolve("diplomes");
            Files.createDirectories(dir);
            Path p = dir.resolve("demo-piece.pdf");
            if (!Files.exists(p)) Files.writeString(p, "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n"
                    + "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 100]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n", StandardCharsets.ISO_8859_1);
            return "/media/diplomes/demo-piece.pdf";
        } catch (IOException e) { return "/media/diplomes/demo-piece.pdf"; }
    }

    private String randomPassword() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 12; i++) sb.append(ALPHABET.charAt(random.nextInt(ALPHABET.length())));
        return sb.toString();
    }
}

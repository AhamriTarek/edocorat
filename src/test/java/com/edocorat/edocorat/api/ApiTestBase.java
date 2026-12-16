package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import com.edocorat.edocorat.service.GoogleIdTokenVerifier;
import com.jayway.jsonpath.JsonPath;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.BadJwtException;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

/** Socle des tests d'API : base H2 isolée (profil « test »), faux vérificateur Google, aides de création de données. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@org.springframework.context.annotation.Import(ApiTestBase.FakeGoogle.class)
public abstract class ApiTestBase {
    protected static final AtomicInteger SEQ = new AtomicInteger();

    @Autowired protected MockMvc mvc;
    @Autowired protected UserRepository users;
    @Autowired protected RoleRepository roles;
    @Autowired protected PasswordEncoder encoder;
    @Autowired protected CandidatRepository candidats;
    @Autowired protected PaysRepository pays;
    @Autowired protected ProfesseurRepository professeurs;
    @Autowired protected EtablissementRepository etablissements;
    @Autowired protected CedRepository ceds;
    @Autowired protected FormationDoctoraleRepository formations;
    @Autowired protected LaboratoireRepository labos;
    @Autowired protected SujetRepository sujets;
    @Autowired protected PostulerRepository postulers;
    @Autowired protected CommissionRepository commissions;
    @Autowired protected ExaminerRepository examiners;
    @Autowired protected EmailTokenRepository tokens;
    @Autowired protected DiplomeRepository diplomes;

    /** Remplace le vrai vérificateur Google : « valid:<email> » est accepté, tout le reste est un jeton invalide. */
    @TestConfiguration
    static class FakeGoogle {
        @Bean @Primary
        GoogleIdTokenVerifier fakeGoogleVerifier() {
            return idToken -> {
                if (idToken != null && idToken.startsWith("valid:")) return Map.of("email", idToken.substring(6), "email_verified", true);
                throw new BadJwtException("jeton de test invalide");
            };
        }
    }

    protected String uniq(String base) { return base + SEQ.incrementAndGet(); }

    protected User makeUser(String email, String role, String password) {
        Role r = roles.findByName(role);
        if (r == null) { r = new Role(); r.setName(role); r = roles.save(r); }
        User u = new User();
        u.setUsername(email); u.setEmail(email); u.setFirstName("Prénom"); u.setLastName("Nom"); u.setPassword(encoder.encode(password));
        u.setIsSuperuser(false); u.setIsStaff(false); u.setIsActive(true); u.setDateJoined(LocalDateTime.now());
        u.getRoles().add(r);
        return users.save(u);
    }

    protected Candidat makeCandidat(String email) {
        User u = makeUser(email, "ROLE_CANDIDAT", "motdepasse1");
        Candidat c = new Candidat();
        c.setUser(u); c.setCne(uniq("CNE")); c.setCin(uniq("CIN")); c.setAdresse("Adresse"); c.setVille("Fès"); c.setVilleDeNaissance("Fès");
        c.setDateDeNaissance(LocalDate.of(1999, 1, 1)); c.setFonctionaire(false); c.setEtatDossier(0);
        c.setPays(pays.findFirstByNomIgnoreCase("Morocco").orElseGet(() -> { Pays p = new Pays(); p.setNom("Morocco"); return pays.save(p); }));
        return candidats.save(c);
    }

    protected Etablissement etab() {
        return etablissements.findById("T1").orElseGet(() -> { Etablissement e = new Etablissement(); e.setIdEtablissement("T1"); e.setNomEtablissement("Établissement test"); return etablissements.save(e); });
    }

    protected Professeur makeProf(String email) {
        User u = makeUser(email, "ROLE_PROFESSEUR", "motdepasse1");
        Professeur p = new Professeur();
        p.setUserId(u.getId()); p.setUser(u); p.setEtablissement(etab()); p.setGrade("PES"); p.setNombreEncadrer(0); p.setNombreProposer(0);
        return professeurs.save(p);
    }

    protected FormationDoctorale formation() {
        return formations.findAll().stream().findFirst().orElseGet(() -> {
            Ced ced = new Ced(); ced.setTitre("CED test"); ced = ceds.save(ced);
            FormationDoctorale f = new FormationDoctorale(); f.setTitre("Formation test"); f.setInitiale("FT"); f.setCed(ced); f.setEtablissement(etab());
            return formations.save(f); });
    }

    protected Sujet makeSujet(Professeur prof, boolean publie) {
        Sujet s = new Sujet(); s.setTitre(uniq("Sujet test ")); s.setDescription("d"); s.setPublier(publie); s.setProfesseur(prof); s.setFormationDoctorale(formation());
        return sujets.save(s);
    }

    protected Laboratoire labo(Professeur dir) {
        return labos.findAll().stream().findFirst().orElseGet(() -> {
            Laboratoire l = new Laboratoire(); l.setNomLaboratoire("Labo test"); l.setCed(formation().getCed()); l.setEtablissement(etab()); l.setDirecteur(dir);
            return labos.save(l); });
    }

    /** Commission dont les professeurs donnés sont membres, avec un candidat examiné sur un sujet. */
    protected Examiner makeExamen(Sujet sujet, Candidat candidat, Professeur... membres) {
        Commission c = new Commission();
        c.setDateCommission(LocalDate.now().plusDays(7)); c.setHeure(java.time.LocalTime.of(9, 0)); c.setLieu("Salle test"); c.setLabo(labo(membres[0]));
        for (Professeur m : membres) c.getProfesseurs().add(m);
        c = commissions.save(c);
        Examiner e = new Examiner(); e.setCommission(c); e.setSujet(sujet); e.setCandidat(candidat);
        return examiners.save(e);
    }

    protected String login(String email, String password) throws Exception {
        MvcResult r = mvc.perform(post("/api/token/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"" + email + "\",\"password\":\"" + password + "\"}")).andReturn();
        return JsonPath.read(r.getResponse().getContentAsString(), "$.access");
    }

    protected static <B extends org.springframework.test.web.servlet.request.AbstractMockHttpServletRequestBuilder<B>> B bearer(B b, String token) { return b.header("Authorization", "Bearer " + token); }

    protected static final byte[] PNG = {(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A, 0, 0, 0, 0};
    protected static final byte[] PDF = "%PDF-1.4\n%%EOF\n".getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
}

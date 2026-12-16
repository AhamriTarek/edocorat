package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class ProfesseurApiTest extends ApiTestBase {

    // ------------------------------------------------------------ OAuth2 Google
    @Test
    void verifyIsProf_tokenInvalide_401() throws Exception {
        mvc.perform(post("/api/verify-is-prof/").contentType(MediaType.APPLICATION_JSON).content("{\"token\":\"n-importe-quoi\"}")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/verify-is-prof/").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isBadRequest());
    }

    @Test
    void verifyIsProf_emailNonProfesseur_403() throws Exception {
        String candidat = uniq("cand") + "@test.local";
        makeCandidat(candidat);
        mvc.perform(post("/api/verify-is-prof/").contentType(MediaType.APPLICATION_JSON).content("{\"token\":\"valid:" + candidat + "\"}"))
                .andExpect(status().isForbidden()).andExpect(jsonPath("$.detail").value(containsString("Aucun professeur")));
        mvc.perform(post("/api/verify-is-prof/").contentType(MediaType.APPLICATION_JSON).content("{\"token\":\"valid:inconnu@test.local\"}")).andExpect(status().isForbidden());
    }

    @Test
    void verifyIsProf_professeur_ok_formatAuthProf() throws Exception {
        String email = uniq("prof") + "@test.local";
        makeProf(email);
        MvcResult r = mvc.perform(post("/api/verify-is-prof/").contentType(MediaType.APPLICATION_JSON).content("{\"token\":\"valid:" + email + "\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.email").value(email)).andExpect(jsonPath("$.groups[0]").value("professeur"))
                .andExpect(jsonPath("$.access").isNotEmpty()).andExpect(jsonPath("$.refresh").isNotEmpty())
                .andExpect(jsonPath("$.grade").value("PES")).andExpect(jsonPath("$.nombreProposer").value(0)).andExpect(jsonPath("$.nombreEncadrer").value(0))
                .andExpect(jsonPath("$.nom").exists()).andExpect(jsonPath("$.prenom").exists()).andExpect(jsonPath("$").value(hasKey("pathPhoto"))).andReturn();
        String access = JsonPath.read(r.getResponse().getContentAsString(), "$.access");
        mvc.perform(bearer(get("/api/get-user-info/"), access)).andExpect(status().isOk()).andExpect(jsonPath("$.groups[0]").value("professeur"));
        // un candidat n'a pas accès aux routes professeur
        String c = uniq("cc") + "@test.local"; makeCandidat(c);
        mvc.perform(bearer(get("/api/sujets/"), login(c, "motdepasse1"))).andExpect(status().isForbidden());
    }

    // ------------------------------------------------------------ sujets
    private String sujetJson(String titre, Long fd, String co) {
        return "{\"titre\":\"" + titre + "\",\"description\":\"Desc\",\"formationDoctoraleId\":" + fd + (co == null ? "" : ",\"coDirecteurId\":" + co) + "}";
    }

    @Test
    void sujets_crud_etIsolationEntreProfesseurs() throws Exception {
        String a = uniq("sa") + "@test.local", b = uniq("sb") + "@test.local";
        makeProf(a); makeProf(b);
        String ta = login(a, "motdepasse1"), tb = login(b, "motdepasse1");
        Long fd = formation().getId();
        MvcResult r = mvc.perform(bearer(post("/api/sujets/").contentType(MediaType.APPLICATION_JSON).content(sujetJson("Mon sujet", fd, null)), ta))
                .andExpect(status().isCreated()).andExpect(jsonPath("$.titre").value("Mon sujet")).andExpect(jsonPath("$.publier").value(false))
                .andExpect(jsonPath("$.professeur.nom").exists()).andExpect(jsonPath("$.formationDoctorale.titre").exists()).andReturn();
        int id = JsonPath.read(r.getResponse().getContentAsString(), "$.id");
        mvc.perform(bearer(get("/api/sujets/"), ta)).andExpect(jsonPath("$.count").value(1));
        mvc.perform(bearer(get("/api/sujets/"), tb)).andExpect(jsonPath("$.count").value(0));              // B ne voit pas les sujets de A
        mvc.perform(bearer(get("/api/sujets/" + id + "/"), tb)).andExpect(status().isNotFound());
        mvc.perform(bearer(put("/api/sujets/" + id + "/").contentType(MediaType.APPLICATION_JSON).content(sujetJson("Piraté", fd, null)), tb)).andExpect(status().isNotFound());
        mvc.perform(bearer(delete("/api/sujets/" + id + "/"), tb)).andExpect(status().isNotFound());
        mvc.perform(bearer(put("/api/sujets/" + id + "/").contentType(MediaType.APPLICATION_JSON).content(sujetJson("Titre modifié", fd, "\"\"")), ta))
                .andExpect(status().isOk()).andExpect(jsonPath("$.titre").value("Titre modifié"));
        mvc.perform(bearer(post("/api/sujets/").contentType(MediaType.APPLICATION_JSON).content("{\"titre\":\"\",\"formationDoctoraleId\":" + fd + "}"), ta))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.errors.titre").exists());
        Long coId = professeurs.findByEmail(b).orElseThrow().getId();
        mvc.perform(bearer(put("/api/sujets/" + id + "/").contentType(MediaType.APPLICATION_JSON).content(sujetJson("Avec co", fd, "\"" + coId + "\"")), ta))
                .andExpect(jsonPath("$.coDirecteur.id").value(coId.intValue()));
        mvc.perform(bearer(delete("/api/sujets/" + id + "/"), ta)).andExpect(status().isNoContent());
    }

    @Test
    void formationsEtProfesseurs_listes() throws Exception {
        String a = uniq("lp") + "@test.local"; makeProf(a);
        formation();
        mvc.perform(bearer(get("/api/get-professeurs/"), login(a, "motdepasse1"))).andExpect(status().isOk()).andExpect(jsonPath("$.results[0].nom").exists());
        mvc.perform(get("/api/formation-doctorale/")).andExpect(jsonPath("$.results[0].titre").exists()).andExpect(jsonPath("$.results[0].ced.titre").exists());
    }

    // ------------------------------------------------------------ candidats, profil
    @Test
    void getCandidatProfile_regleAcces() throws Exception {
        Professeur p1 = makeProf(uniq("pf1") + "@test.local"), p2 = makeProf(uniq("pf2") + "@test.local"), p3 = makeProf(uniq("pf3") + "@test.local");
        Candidat postule = makeCandidat(uniq("c1") + "@test.local"), commission = makeCandidat(uniq("c2") + "@test.local"), etranger = makeCandidat(uniq("c3") + "@test.local");
        Sujet s = makeSujet(p1, true);
        Postuler po = new Postuler(); po.setCandidat(postule); po.setSujet(s); postulers.save(po);
        makeExamen(makeSujet(p2, true), commission, p1, p2);   // p1 est membre de la commission de « commission »
        String t1 = login(p1.getUser().getEmail(), "motdepasse1"), t3 = login(p3.getUser().getEmail(), "motdepasse1");
        mvc.perform(bearer(get("/api/get-candidat-profile/" + postule.getId()), t1)).andExpect(status().isOk())
                .andExpect(jsonPath("$.cne").value(postule.getCne())).andExpect(jsonPath("$.diplomes").isArray());
        mvc.perform(bearer(get("/api/get-candidat-profile/" + commission.getId()), t1)).andExpect(status().isOk());      // candidat d'une de ses commissions
        mvc.perform(bearer(get("/api/get-candidat-profile/" + etranger.getId()), t1)).andExpect(status().isForbidden());  // aucun lien
        mvc.perform(bearer(get("/api/get-candidat-profile/" + postule.getId()), t3)).andExpect(status().isForbidden());   // autre professeur
        mvc.perform(bearer(get("/api/get-candidat-profile/999999"), t1)).andExpect(status().isNotFound());
        // « Voir ses candidats » : seulement ceux de SES sujets
        mvc.perform(bearer(get("/api/get-professeur-candidats/"), t1)).andExpect(jsonPath("$.count").value(1)).andExpect(jsonPath("$.results[0].candidat.cne").value(postule.getCne()));
        mvc.perform(bearer(get("/api/get-professeur-candidats/"), t3)).andExpect(jsonPath("$.count").value(0));
    }

    // ------------------------------------------------------------ commissions, examiner, notifier
    @Test
    void commissions_examiner_notifier_etNotificationCandidat() throws Exception {
        Professeur membre = makeProf(uniq("m") + "@test.local"), horsCommission = makeProf(uniq("h") + "@test.local");
        String candEmail = uniq("ce") + "@test.local";
        Candidat cand = makeCandidat(candEmail);
        Sujet sujet = makeSujet(membre, true);
        Examiner e = makeExamen(sujet, cand, membre);
        String tm = login(membre.getUser().getEmail(), "motdepasse1"), th = login(horsCommission.getUser().getEmail(), "motdepasse1");
        mvc.perform(bearer(get("/api/participant/"), tm)).andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].participants.length()").value(1)).andExpect(jsonPath("$[0].sujets[0].id").value(sujet.getId().intValue()));
        mvc.perform(bearer(get("/api/participant/"), th)).andExpect(jsonPath("$.length()").value(0));
        mvc.perform(bearer(get("/api/examiner/"), tm)).andExpect(jsonPath("$.count").value(1)).andExpect(jsonPath("$.results[0].cne").value(cand.getCne()));
        mvc.perform(bearer(get("/api/examiner/"), th)).andExpect(jsonPath("$.count").value(0));
        // notes : seulement un membre
        String patch = "{\"noteDossier\":15.5,\"noteEntretien\":14,\"decision\":\"Liste principale\"}";
        mvc.perform(bearer(patch("/api/examiner/" + e.getId() + "/").contentType(MediaType.APPLICATION_JSON).content(patch), th)).andExpect(status().isForbidden());
        mvc.perform(bearer(patch("/api/examiner/" + e.getId() + "/").contentType(MediaType.APPLICATION_JSON).content("{\"noteDossier\":25}"), tm)).andExpect(status().isBadRequest());
        mvc.perform(bearer(patch("/api/examiner/" + e.getId() + "/").contentType(MediaType.APPLICATION_JSON).content("{\"decision\":\"Peut-être\"}"), tm)).andExpect(status().isBadRequest());
        mvc.perform(bearer(patch("/api/examiner/" + e.getId() + "/").contentType(MediaType.APPLICATION_JSON).content(patch), tm))
                .andExpect(status().isOk()).andExpect(jsonPath("$.decision").value("Liste principale")).andExpect(jsonPath("$.noteDossier").value(15.5));
        // notifier : réservé aux membres ; convocation puis résultat
        Long cid = e.getCommission().getId();
        mvc.perform(bearer(post("/api/participant/" + cid + "/notifier/").contentType(MediaType.APPLICATION_JSON).content("{\"type\":\"COMMISSION\"}"), th)).andExpect(status().isForbidden());
        mvc.perform(bearer(post("/api/participant/" + cid + "/notifier/").contentType(MediaType.APPLICATION_JSON).content("{\"type\":\"BIDON\"}"), tm)).andExpect(status().isBadRequest());
        mvc.perform(bearer(post("/api/participant/" + cid + "/notifier/").contentType(MediaType.APPLICATION_JSON).content("{\"type\":\"COMMISSION\"}"), tm))
                .andExpect(status().isOk()).andExpect(jsonPath("$.notified").value(1));
        mvc.perform(bearer(post("/api/participant/" + cid + "/notifier/").contentType(MediaType.APPLICATION_JSON).content("{\"type\":\"COMMISSION\"}"), tm))
                .andExpect(jsonPath("$.notified").value(0));   // pas de doublon
        mvc.perform(bearer(post("/api/participant/" + cid + "/notifier/").contentType(MediaType.APPLICATION_JSON).content("{\"type\":\"RESULTAT\"}"), tm)).andExpect(jsonPath("$.notified").value(1));
        // le candidat voit ses notifications (les plus récentes d'abord) et peut s'inscrire (accepté)
        String tc = login(candEmail, "motdepasse1");
        mvc.perform(bearer(get("/api/get-candidat-notifications/"), tc)).andExpect(jsonPath("$.count").value(2))
                .andExpect(jsonPath("$.results[0].type").value("RESULTAT")).andExpect(jsonPath("$.results[1].type").value("COMMISSION"))
                .andExpect(jsonPath("$.results[1].commission.lieu").value("Salle test")).andExpect(jsonPath("$.results[1].sujet.titre").exists());
        mvc.perform(bearer(post("/api/add-inscription/" + sujet.getId() + "/"), tc)).andExpect(status().isCreated());
        mvc.perform(bearer(get("/api/inscrits/"), tm)).andExpect(jsonPath("$.count").value(1)).andExpect(jsonPath("$.results[0].candidat.cne").value(cand.getCne()));
        mvc.perform(bearer(get("/api/inscrits/"), th)).andExpect(jsonPath("$.count").value(0));
    }

    // ------------------------------------------------------------ PV
    @Test
    void pv_pdfPourSonSujetOuSaCommission_403Sinon() throws Exception {
        Professeur proprio = makeProf(uniq("pv1") + "@test.local"), membre = makeProf(uniq("pv2") + "@test.local"), autre = makeProf(uniq("pv3") + "@test.local");
        Candidat c = makeCandidat(uniq("pvc") + "@test.local");
        Sujet sujet = makeSujet(proprio, true);
        makeExamen(sujet, c, proprio, membre);
        for (Professeur p : new Professeur[]{proprio, membre}) {
            MvcResult r = mvc.perform(bearer(get("/api/sujets/" + sujet.getId() + "/pv/"), login(p.getUser().getEmail(), "motdepasse1")))
                    .andExpect(status().isOk()).andExpect(content().contentType(MediaType.APPLICATION_PDF)).andReturn();
            byte[] pdf = r.getResponse().getContentAsByteArray();
            assertTrue(pdf.length > 500, "PDF non vide");
            assertEquals("%PDF", new String(pdf, 0, 4), "signature PDF");
        }
        mvc.perform(bearer(get("/api/sujets/" + sujet.getId() + "/pv/"), login(autre.getUser().getEmail(), "motdepasse1"))).andExpect(status().isForbidden());
        mvc.perform(bearer(get("/api/sujets/999999/pv/"), login(proprio.getUser().getEmail(), "motdepasse1"))).andExpect(status().isNotFound());
    }
}

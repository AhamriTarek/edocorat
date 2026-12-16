package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class CandidatApiTest extends ApiTestBase {

    private String registerBody(String email, String cne) {
        return "{\"email\":\"" + email + "\",\"nom\":\"Test\",\"prenom\":\"Candidat\",\"password\":\"motdepasse1\",\"cne\":\"" + cne + "\",\"cin\":\"AB123\","
                + "\"pays\":\"Morocco\",\"adresse\":\"Rue 1\",\"villeDeNaissance\":\"Fès\",\"ville\":\"Fès\",\"dateDeNaissance\":\"1999-04-02\","
                + "\"sexe\":\"m\",\"typeDeHandiCape\":\"aucune\",\"situationfamiliale\":\"celebataire\"}";
    }

    @Test
    void inscriptionComplete_puisConnexionJwt() throws Exception {
        String email = uniq("nouveau") + "@test.local";
        mvc.perform(post("/api/confirm-email/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"" + email + "\",\"nom\":\"Test\",\"prenom\":\"Candidat\",\"origin\":\"http://localhost:5173/home/candidat/register\"}"))
                .andExpect(status().isOk());
        String token = tokens.findAll().stream().filter(t -> t.getEmail().equals(email)).findFirst().orElseThrow().getToken();
        mvc.perform(post("/api/verify-token/").contentType(MediaType.APPLICATION_JSON).content("{\"token\":\"" + token + "\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.email").value(email)).andExpect(jsonPath("$.nom").value("Test"));
        mvc.perform(post("/api/register/candidat/").contentType(MediaType.APPLICATION_JSON).content(registerBody(email, uniq("CNE"))))
                .andExpect(status().isCreated());
        // le jeton est à usage unique : une seconde inscription est refusée
        mvc.perform(post("/api/register/candidat/").contentType(MediaType.APPLICATION_JSON).content(registerBody(email, uniq("CNE"))))
                .andExpect(status().is4xxClientError());

        MvcResult r = mvc.perform(post("/api/token/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"" + email + "\",\"password\":\"motdepasse1\"}")).andExpect(status().isOk())
                .andExpect(jsonPath("$.access").isNotEmpty()).andExpect(jsonPath("$.refresh").isNotEmpty()).andReturn();
        String access = JsonPath.read(r.getResponse().getContentAsString(), "$.access");
        String refresh = JsonPath.read(r.getResponse().getContentAsString(), "$.refresh");
        mvc.perform(bearer(get("/api/get-user-info/"), access)).andExpect(status().isOk())
                .andExpect(jsonPath("$.groups[0]").value("candidat")).andExpect(jsonPath("$.email").value(email));
        mvc.perform(bearer(get("/api/candidat-info/"), access)).andExpect(status().isOk()).andExpect(jsonPath("$.nom").value("Test"))
                .andExpect(jsonPath("$.pays").value("Morocco")).andExpect(jsonPath("$.situation_familiale").value("celebataire"));
        // refresh : nouveau jeton d'accès ; un jeton de refresh n'est pas un jeton d'accès
        mvc.perform(post("/api/token/refresh/").contentType(MediaType.APPLICATION_JSON).content("{\"refresh\":\"" + refresh + "\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.access").isNotEmpty());
        mvc.perform(bearer(get("/api/get-user-info/"), refresh)).andExpect(status().isUnauthorized());
    }

    @Test
    void emailDejaUtilise_refuse() throws Exception {
        String email = uniq("existant") + "@test.local";
        makeCandidat(email);
        mvc.perform(post("/api/confirm-email/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"" + email + "\",\"nom\":\"T\",\"prenom\":\"T\"}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("email_exists"));
    }

    @Test
    void registre_sansEmailConfirme_refuse_etCneExistant_409() throws Exception {
        mvc.perform(post("/api/register/candidat/").contentType(MediaType.APPLICATION_JSON).content(registerBody(uniq("x") + "@test.local", uniq("CNE"))))
                .andExpect(status().isBadRequest());
        Candidat existant = makeCandidat(uniq("c") + "@test.local");
        String email = uniq("y") + "@test.local";
        mvc.perform(post("/api/confirm-email/").contentType(MediaType.APPLICATION_JSON).content("{\"email\":\"" + email + "\",\"nom\":\"T\",\"prenom\":\"T\"}")).andExpect(status().isOk());
        String token = tokens.findAll().stream().filter(t -> t.getEmail().equals(email)).findFirst().orElseThrow().getToken();
        mvc.perform(post("/api/verify-token/").contentType(MediaType.APPLICATION_JSON).content("{\"token\":\"" + token + "\"}")).andExpect(status().isOk());
        mvc.perform(post("/api/register/candidat/").contentType(MediaType.APPLICATION_JSON).content(registerBody(email, existant.getCne())))
                .andExpect(status().isConflict()).andExpect(jsonPath("$.code").value("cne_exists"));
    }

    @Test
    void motDePasseFaux_401_etRoutesProtegeesSansJeton_401() throws Exception {
        String email = uniq("mdp") + "@test.local";
        makeCandidat(email);
        mvc.perform(post("/api/token/").contentType(MediaType.APPLICATION_JSON).content("{\"username\":\"" + email + "\",\"password\":\"faux\"}"))
                .andExpect(status().isUnauthorized());
        mvc.perform(get("/api/candidat-info/")).andExpect(status().isUnauthorized()).andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON));
    }

    @Test
    void motDePasseOublie_reinitialisation() throws Exception {
        String email = uniq("oubli") + "@test.local";
        makeCandidat(email);
        mvc.perform(post("/api/request-password-reset/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"" + email + "\",\"redirectUrl\":\"http://localhost:5173/home/candidat/perform-reset\"}")).andExpect(status().isOk());
        String token = tokens.findAll().stream().filter(t -> t.getEmail().equals(email) && "RESET".equals(t.getType())).findFirst().orElseThrow().getToken();
        mvc.perform(patch("/api/perform-password-reset/").contentType(MediaType.APPLICATION_JSON).content("{\"password\":\"nouveaumdp99\",\"token\":\"" + token + "\"}"))
                .andExpect(status().isOk());
        assertNotNull(login(email, "nouveaumdp99"));
        mvc.perform(patch("/api/perform-password-reset/").contentType(MediaType.APPLICATION_JSON).content("{\"password\":\"autremdp999\",\"token\":\"" + token + "\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void uploadPhoto_png_ok_etFichiersInvalidesRefuses() throws Exception {
        String email = uniq("photo") + "@test.local";
        makeCandidat(email);
        String access = login(email, "motdepasse1");
        MvcResult r = mvc.perform(bearer(multipart(HttpMethod.PUT, "/api/candidat-info/")
                .file(new MockMultipartFile("pathPhoto", "photo.png", "image/png", PNG)).param("ville", "Rabat"), access))
                .andExpect(status().isOk()).andExpect(jsonPath("$.ville").value("Rabat")).andExpect(jsonPath("$.pathPhoto").value(startsWith("/media/photos/"))).andReturn();
        String path = JsonPath.read(r.getResponse().getContentAsString(), "$.pathPhoto");
        mvc.perform(get(path)).andExpect(status().isOk()).andExpect(content().contentType(MediaType.IMAGE_PNG)); // photo publique
        // faux PNG (texte renommé)
        mvc.perform(bearer(multipart(HttpMethod.PUT, "/api/candidat-info/").file(new MockMultipartFile("pathPhoto", "x.png", "image/png", "pas une image".getBytes())), access))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("invalid_file_type"));
        // > 5 Mo
        mvc.perform(bearer(multipart(HttpMethod.PUT, "/api/candidat-info/").file(new MockMultipartFile("pathPhoto", "gros.png", "image/png", new byte[5 * 1024 * 1024 + 10])), access))
                .andExpect(status().isBadRequest());
        // faux PDF pour le CV
        mvc.perform(bearer(multipart(HttpMethod.PUT, "/api/candidat-info/").file(new MockMultipartFile("pathCv", "cv.pdf", "application/pdf", "texte".getBytes())), access))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("invalid_file_type"));
        // vrai PDF : accepté, mais le fichier exige un jeton
        MvcResult cv = mvc.perform(bearer(multipart(HttpMethod.PUT, "/api/candidat-info/").file(new MockMultipartFile("pathCv", "cv.pdf", "application/pdf", PDF)), access))
                .andExpect(status().isOk()).andReturn();
        String cvPath = JsonPath.read(cv.getResponse().getContentAsString(), "$.pathCv");
        mvc.perform(get(cvPath)).andExpect(status().isUnauthorized());
        mvc.perform(bearer(get(cvPath), access)).andExpect(status().isOk()).andExpect(content().contentType(MediaType.APPLICATION_PDF));
        // un autre candidat ne peut pas lire ce CV
        String autre = uniq("autre") + "@test.local";
        makeCandidat(autre);
        mvc.perform(bearer(get(cvPath), login(autre, "motdepasse1"))).andExpect(status().isForbidden());
    }

    private org.springframework.test.web.servlet.request.MockMultipartHttpServletRequestBuilder diplomeRequest(HttpMethod m, String url) {
        return multipart(m, url);
    }

    @Test
    void parcours_creation_modification_isolation() throws Exception {
        String a = uniq("pa") + "@test.local", b = uniq("pb") + "@test.local";
        makeCandidat(a); makeCandidat(b);
        String ta = login(a, "motdepasse1"), tb = login(b, "motdepasse1");
        var req = diplomeRequest(HttpMethod.POST, "/api/candidat-parcours/")
                .file(new MockMultipartFile("diplomeFile", "d.pdf", "application/pdf", PDF)).file(new MockMultipartFile("releveFile", "r.pdf", "application/pdf", PDF))
                .param("intitule", "baccalauréat").param("type", "baccalauréat").param("dateCommission", "2016-06-30").param("pays", "Morocco")
                .param("ville", "Fès").param("province", "Fès-Meknès").param("mention", "bien").param("etablissement", "Lycée").param("specialite", "Sciences Maths A")
                .param("moyen_generale", "15.5");
        MvcResult r = mvc.perform(bearer(req, ta)).andExpect(status().isCreated()).andExpect(jsonPath("$.annexes.length()").value(2))
                .andExpect(jsonPath("$.moyen_generale").value(15.5)).andReturn();
        int id = JsonPath.read(r.getResponse().getContentAsString(), "$.id");
        mvc.perform(bearer(get("/api/candidat-parcours/"), ta)).andExpect(jsonPath("$.count").value(1)).andExpect(jsonPath("$.results[0].type").value("baccalauréat"));
        mvc.perform(bearer(get("/api/candidat-parcours/"), tb)).andExpect(jsonPath("$.count").value(0));
        // B ne modifie ni ne supprime le diplôme de A
        mvc.perform(bearer(multipart(HttpMethod.PATCH, "/api/candidat-parcours/" + id + "/").param("ville", "Rabat"), tb)).andExpect(status().isNotFound());
        mvc.perform(bearer(delete("/api/candidat-parcours/" + id + "/"), tb)).andExpect(status().isNotFound());
        // A le modifie ; moyenne hors limites refusée
        mvc.perform(bearer(multipart(HttpMethod.PATCH, "/api/candidat-parcours/" + id + "/").param("ville", "Rabat"), ta)).andExpect(status().isOk()).andExpect(jsonPath("$.ville").value("Rabat"));
        mvc.perform(bearer(multipart(HttpMethod.PATCH, "/api/candidat-parcours/" + id + "/").param("moyen_generale", "25"), ta)).andExpect(status().isBadRequest());
        // doublon de type refusé ; fichier manquant refusé
        mvc.perform(bearer(diplomeRequest(HttpMethod.POST, "/api/candidat-parcours/").file(new MockMultipartFile("diplomeFile", "d.pdf", "application/pdf", PDF)).file(new MockMultipartFile("releveFile", "r.pdf", "application/pdf", PDF))
                .param("type", "baccalauréat").param("dateCommission", "2016-06-30").param("pays", "M").param("ville", "F").param("province", "P").param("mention", "bien").param("etablissement", "L").param("moyen_generale", "12"), ta))
                .andExpect(status().isConflict());
        mvc.perform(bearer(diplomeRequest(HttpMethod.POST, "/api/candidat-parcours/").param("type", "licence").param("dateCommission", "2019-06-30").param("pays", "M").param("ville", "F")
                .param("province", "P").param("mention", "bien").param("etablissement", "L").param("moyen_generale", "12"), ta)).andExpect(status().isBadRequest());
        mvc.perform(bearer(delete("/api/candidat-parcours/" + id + "/"), ta)).andExpect(status().isNoContent());
    }

    @Test
    void candidatures_max3_pasDeDoublon_etIsolation() throws Exception {
        String a = uniq("ca") + "@test.local", b = uniq("cb") + "@test.local";
        makeCandidat(a); makeCandidat(b);
        Professeur prof = makeProf(uniq("pr") + "@test.local");
        Sujet s1 = makeSujet(prof, true), s2 = makeSujet(prof, true), s3 = makeSujet(prof, true), s4 = makeSujet(prof, true), nonPublie = makeSujet(prof, false);
        String ta = login(a, "motdepasse1"), tb = login(b, "motdepasse1");
        mvc.perform(bearer(get("/api/get-published-subjects/"), ta)).andExpect(status().isOk())
                .andExpect(jsonPath("$.results[?(@.id==" + nonPublie.getId() + ")]").isEmpty());
        int postuleId = 0;
        for (Sujet s : new Sujet[]{s1, s2, s3}) {
            MvcResult r = mvc.perform(bearer(post("/api/candidat-postules/").contentType(MediaType.APPLICATION_JSON).content("{\"sujet\":" + s.getId() + "}"), ta))
                    .andExpect(status().isCreated()).andExpect(jsonPath("$.sujet").value(s.getId().intValue())).andReturn();
            if (postuleId == 0) postuleId = JsonPath.read(r.getResponse().getContentAsString(), "$.id");
        }
        mvc.perform(bearer(post("/api/candidat-postules/").contentType(MediaType.APPLICATION_JSON).content("{\"sujet\":" + s4.getId() + "}"), ta))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.detail").value(containsString("plus de 3")));
        // même sujet deux fois (autre candidat qui postule puis re-postule)
        mvc.perform(bearer(post("/api/candidat-postules/").contentType(MediaType.APPLICATION_JSON).content("{\"sujet\":" + s1.getId() + "}"), tb)).andExpect(status().isCreated());
        mvc.perform(bearer(post("/api/candidat-postules/").contentType(MediaType.APPLICATION_JSON).content("{\"sujet\":" + s1.getId() + "}"), tb)).andExpect(status().isConflict());
        mvc.perform(bearer(post("/api/candidat-postules/").contentType(MediaType.APPLICATION_JSON).content("{\"sujet\":" + nonPublie.getId() + "}"), tb)).andExpect(status().isNotFound());
        // B ne peut ni supprimer ni modifier la candidature de A
        mvc.perform(bearer(delete("/api/candidat-postules/" + postuleId), tb)).andExpect(status().isNotFound());
        mvc.perform(bearer(multipart(HttpMethod.PATCH, "/api/candidat-postules/" + postuleId + "/").file(new MockMultipartFile("pathFile", "p.pdf", "application/pdf", PDF)), tb)).andExpect(status().isNotFound());
        mvc.perform(bearer(multipart(HttpMethod.PATCH, "/api/candidat-postules/" + postuleId + "/").file(new MockMultipartFile("pathFile", "p.pdf", "application/pdf", PDF)), ta))
                .andExpect(status().isOk()).andExpect(jsonPath("$.pathFile").value(startsWith("/media/postules/")));
        mvc.perform(bearer(get("/api/candidat-postules/"), ta)).andExpect(jsonPath("$.count").value(3));
        mvc.perform(bearer(delete("/api/candidat-postules/" + postuleId), ta)).andExpect(status().isNoContent());
        mvc.perform(bearer(get("/api/candidat-postules/"), ta)).andExpect(jsonPath("$.count").value(2));
        // un professeur n'a pas accès aux routes candidat
        String p = uniq("pp") + "@test.local"; makeProf(p);
        mvc.perform(bearer(get("/api/candidat-postules/"), login(p, "motdepasse1"))).andExpect(status().isForbidden());
    }

    @Test
    void pagination_limitOffset_formatDjango() throws Exception {
        String a = uniq("pg") + "@test.local"; makeCandidat(a);
        Professeur prof = makeProf(uniq("pgp") + "@test.local");
        for (int i = 0; i < 3; i++) makeSujet(prof, true);
        String t = login(a, "motdepasse1");
        long total = sujets.findAll().stream().filter(s -> Boolean.TRUE.equals(s.getPublier())).count();
        mvc.perform(bearer(get("/api/get-published-subjects/?limit=2&offset=0"), t)).andExpect(jsonPath("$.count").value((int) total))
                .andExpect(jsonPath("$.results.length()").value(2)).andExpect(jsonPath("$.previous").value(nullValue()))
                .andExpect(jsonPath("$.next").value(allOf(startsWith("http://"), containsString("offset=2"), containsString("limit=2"))));
        mvc.perform(bearer(get("/api/get-published-subjects/?limit=2&offset=2"), t)).andExpect(jsonPath("$.previous").value(containsString("offset=0")));
    }

    @Test
    void notifications_etInscription_seulementSiAccepte() throws Exception {
        String a = uniq("nt") + "@test.local";
        Candidat c = makeCandidat(a);
        Professeur prof = makeProf(uniq("ntp") + "@test.local");
        Sujet sujet = makeSujet(prof, true), autre = makeSujet(prof, true);
        Examiner e = makeExamen(sujet, c, prof);
        String t = login(a, "motdepasse1");
        mvc.perform(bearer(post("/api/add-inscription/" + sujet.getId() + "/"), t)).andExpect(status().isForbidden()); // pas encore accepté
        e.setDecision("Liste principale"); examiners.save(e);
        mvc.perform(bearer(post("/api/add-inscription/" + autre.getId() + "/"), t)).andExpect(status().isForbidden()); // autre sujet
        mvc.perform(bearer(post("/api/add-inscription/" + sujet.getId() + "/"), t)).andExpect(status().isCreated());
        mvc.perform(bearer(post("/api/add-inscription/" + sujet.getId() + "/"), t)).andExpect(status().isConflict());
        mvc.perform(bearer(get("/api/get-candidat-notifications/"), t)).andExpect(status().isOk()).andExpect(jsonPath("$.count").value(0));
    }

    @Test
    void configEtDonneesPubliques_sansJeton() throws Exception {
        mvc.perform(get("/api/get-base-config/")).andExpect(status().isOk()).andExpect(jsonPath("$.max_sujet_postuler").value(3));
        mvc.perform(get("/api/formation-doctorale/")).andExpect(status().isOk()).andExpect(jsonPath("$.results").isArray());
    }
}

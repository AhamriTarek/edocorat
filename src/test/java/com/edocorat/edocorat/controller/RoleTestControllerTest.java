package com.edocorat.edocorat.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/*
 * @SpringBootTest + @AutoConfigureMockMvc : sous Spring Boot 4, la tranche @WebMvcTest
 * n'applique pas automatiquement le configurateur springSecurity() de spring-security-test,
 * donc ni @WithMockUser ni .with(user(...)) n'étaient pris en compte (requêtes vues comme
 * anonymes -> 302 vers /login, cf. §6 du rapport). Le contexte complet + @AutoConfigureMockMvc
 * applique bien springSecurity(), ce qui fait fonctionner les post-processors par requête.
 * L'authentification est fournie par requête via .with(user(...)) (aucun accès à la base).
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class RoleTestControllerTest {

    @Autowired
    private MockMvc mvc;

    // admin : ROLE_ADMIN + ROLE_USER -> 200 / 200 / 200
    @Test
    void admin_accedeATout() throws Exception {
        mvc.perform(get("/test/admin").with(user("admin").roles("ADMIN", "USER"))).andExpect(status().isOk());
        mvc.perform(get("/test/user").with(user("admin").roles("ADMIN", "USER"))).andExpect(status().isOk());
        mvc.perform(get("/test/accepted").with(user("admin").roles("ADMIN", "USER"))).andExpect(status().isOk());
    }

    // user : ROLE_USER seulement -> 403 / 200 / 200
    @Test
    void user_refuseAdmin_accepteUserEtAccepted() throws Exception {
        mvc.perform(get("/test/admin").with(user("user").roles("USER"))).andExpect(status().isForbidden());
        mvc.perform(get("/test/user").with(user("user").roles("USER"))).andExpect(status().isOk());
        mvc.perform(get("/test/accepted").with(user("user").roles("USER"))).andExpect(status().isOk());
    }

    // candidat : aucun rôle -> 403 / 403 / 403
    @Test
    void candidat_toutRefuse() throws Exception {
        mvc.perform(get("/test/admin").with(user("candidat").authorities())).andExpect(status().isForbidden());
        mvc.perform(get("/test/user").with(user("candidat").authorities())).andExpect(status().isForbidden());
        mvc.perform(get("/test/accepted").with(user("candidat").authorities())).andExpect(status().isForbidden());
    }

    // sans utilisateur : /test/admin -> 302 (redirection vers /login)
    @Test
    void anonyme_redirigeVersLogin() throws Exception {
        mvc.perform(get("/test/admin")).andExpect(status().isFound());
    }
}

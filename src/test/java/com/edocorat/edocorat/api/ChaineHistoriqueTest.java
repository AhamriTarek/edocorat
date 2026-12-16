package com.edocorat.edocorat.api;

import org.junit.jupiter.api.Test;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/** La chaîne formLogin existante n'est pas modifiée par la chaîne JWT de /api/**. */
class ChaineHistoriqueTest extends ApiTestBase {
    @Test
    void accueilPublic_etRedirectionLoginInchangee() throws Exception {
        mvc.perform(get("/home")).andExpect(status().isOk());
        mvc.perform(get("/")).andExpect(status().isOk());
        mvc.perform(get("/test/admin")).andExpect(status().isFound()).andExpect(header().string("Location", org.hamcrest.Matchers.endsWith("/login")));
    }

    @Test
    void testRoles_inchanges() throws Exception {
        mvc.perform(get("/test/admin").with(user("admin").roles("ADMIN", "USER"))).andExpect(status().isOk());
        mvc.perform(get("/test/admin").with(user("user").roles("USER"))).andExpect(status().isForbidden());
        mvc.perform(get("/test/me").with(user("user").roles("USER"))).andExpect(status().isOk());
    }

    @Test
    void routePublique_ignoreUnEnTeteAuthorizationExpire() throws Exception {
        // le refresh est appelé avec l'ancien jeton d'accès : l'en-tête ne doit pas provoquer un rejet du Bearer
        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/token/refresh/")
                .header("Authorization", "Bearer jeton.expire.invalide").contentType("application/json").content("{\"refresh\":\"x\"}"))
                .andExpect(status().isUnauthorized()).andExpect(jsonPath("$.detail").value(org.hamcrest.Matchers.containsString("rafraîchissement")));
    }

    @Test
    void api_neRedirigePasVersLogin() throws Exception {
        mvc.perform(get("/api/candidat-info/")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/get-user-info/").header("Authorization", "Bearer jeton.invalide.ici")).andExpect(status().isUnauthorized());
    }
}

package com.edocorat.edocorat.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.MediaType;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping(value = {"/", "/home"}, produces = MediaType.TEXT_HTML_VALUE)
    public String home(HttpServletRequest request) {
        CsrfToken token = (CsrfToken) request.getAttribute("_csrf");
        String csrfField = (token != null)
                ? "<input type=\"hidden\" name=\"" + token.getParameterName() + "\" value=\"" + token.getToken() + "\"/>"
                : "";
        return "<!DOCTYPE html>"
                + "<html lang=\"fr\"><head><meta charset=\"UTF-8\"><title>eDoctorat</title></head>"
                + "<body>"
                + "<h1>Bienvenue sur eDoctorat</h1>"
                + "<p>Page d'accueil publique de l'application.</p>"
                + "<ul>"
                + "<li><a href=\"/test/me\">Se connecter</a></li>"
                + "<li>"
                + "<form method=\"post\" action=\"/logout\" style=\"display:inline\">"
                + csrfField
                + "<button type=\"submit\">Se déconnecter (/logout)</button>"
                + "</form>"
                + "</li>"
                + "</ul>"
                + "</body></html>";
    }
}

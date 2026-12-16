package com.edocorat.edocorat.controller;

import com.edocorat.edocorat.annotation.IsAccepted;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RoleTestController {

    @GetMapping("/test/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public String admin() {
        return "Accès ADMIN OK";
    }

    @GetMapping("/test/user")
    @Secured("ROLE_USER")
    public String user() {
        return "Accès USER OK";
    }

    @GetMapping("/test/accepted")
    @IsAccepted
    public String accepted() {
        return "Accès IsAccepted OK";
    }

    @GetMapping("/test/me")
    public String me() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return "Utilisateur : " + authentication.getName()
                + " | Authorities : " + authentication.getAuthorities();
    }

}

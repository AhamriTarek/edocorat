package com.edocorat.edocorat.config;

import com.edocorat.edocorat.model.Role;
import com.edocorat.edocorat.model.User;
import com.edocorat.edocorat.repository.RoleRepository;
import com.edocorat.edocorat.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Component
@org.springframework.core.annotation.Order(1)
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;

    public DataInitializer(RoleRepository roleRepository, UserRepository userRepository) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // 1) Les rôles : les noms DOIVENT être "ROLE_ADMIN" / "ROLE_USER"
        //    car hasRole('USER') vérifie l'autorité "ROLE_USER".
        createRoleIfMissing("ROLE_ADMIN");
        createRoleIfMissing("ROLE_USER");
        // Rôles métier eDoctorat (valeurs exposées dans « groups » : candidat, professeur, directeur_*)
        for (String r : new String[]{"ROLE_CANDIDAT", "ROLE_PROFESSEUR", "ROLE_DIRECTEUR_LABO", "ROLE_DIRECTEUR_CED",
                "ROLE_DIRECTEUR_POLE", "ROLE_DIRECTEUR_SCOLARITE"}) {
            createRoleIfMissing(r);
        }

        Role roleAdmin = roleRepository.findByName("ROLE_ADMIN");
        Role roleUser = roleRepository.findByName("ROLE_USER");

        // 2) admin / admin -> ROLE_ADMIN + ROLE_USER
        if (userRepository.findByUsername("admin") == null) {
            String mdpe = new BCryptPasswordEncoder().encode("admin");
            User u = new User();
            u.setUsername("admin");
            u.setPassword("{bcrypt}" + mdpe);
            fillRequiredFields(u, "Admin", "Admin", "admin@edocorat.local", true, true);
            u.getRoles().add(roleAdmin);
            u.getRoles().add(roleUser);
            userRepository.save(u);
        }

        // user / user -> ROLE_USER seulement
        if (userRepository.findByUsername("user") == null) {
            String mdpe = new BCryptPasswordEncoder().encode("user");
            User u = new User();
            u.setUsername("user");
            u.setPassword("{bcrypt}" + mdpe);
            fillRequiredFields(u, "User", "User", "user@edocorat.local", false, false);
            u.getRoles().add(roleUser);
            userRepository.save(u);
        }

        // candidat / candidat -> AUCUN rôle (pour tester les refus)
        if (userRepository.findByUsername("candidat") == null) {
            String mdpe = new BCryptPasswordEncoder().encode("candidat");
            User u = new User();
            u.setUsername("candidat");
            u.setPassword("{bcrypt}" + mdpe);
            fillRequiredFields(u, "Candidat", "Candidat", "candidat@edocorat.local", false, false);
            userRepository.save(u);
        }
    }

    private void createRoleIfMissing(String name) {
        if (roleRepository.findByName(name) == null) {
            Role role = new Role();
            role.setName(name);
            roleRepository.save(role);
        }
    }

    // Renseigne les colonnes NOT NULL de la table auth_user que le TP n'aborde pas.
    private void fillRequiredFields(User u, String firstName, String lastName, String email,
                                    boolean superuser, boolean staff) {
        u.setFirstName(firstName);
        u.setLastName(lastName);
        u.setEmail(email);
        u.setIsSuperuser(superuser);
        u.setIsStaff(staff);
        u.setIsActive(true);
        u.setDateJoined(LocalDateTime.now());
    }

}

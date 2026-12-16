package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import com.edocorat.edocorat.service.*;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * GET /media/{dossier}/{fichier}. Photos : publiques (noms aléatoires, balise <img>). PDF (cv, diplomes, postules) :
 * jeton requis ; accès au candidat propriétaire, aux professeurs concernés (voir AccessService) et à l'admin.
 */
@RestController
public class MediaController {
    private final FileStorageService files;
    private final UserRepository users;
    private final CandidatRepository candidats;
    private final AnnexeRepository annexes;
    private final PostulerRepository postulers;
    private final InscriptionRepository inscriptions;
    private final AccessService access;

    public MediaController(FileStorageService files, UserRepository users, CandidatRepository candidats, AnnexeRepository annexes,
                           PostulerRepository postulers, InscriptionRepository inscriptions, AccessService access) {
        this.files = files; this.users = users; this.candidats = candidats; this.annexes = annexes;
        this.postulers = postulers; this.inscriptions = inscriptions; this.access = access;
    }

    @GetMapping("/media/{folder}/{filename:.+}")
    @Transactional(readOnly = true)
    public ResponseEntity<Resource> get(@PathVariable String folder, @PathVariable String filename, Authentication auth) {
        Resource r = files.load(folder, filename);
        if (r == null) throw ApiException.notFound("Fichier introuvable.");
        boolean pdf = filename.endsWith(".pdf");
        if (!"photos".equals(folder)) {
            if (auth == null || !(auth.getPrincipal() instanceof Jwt jwt)) throw ApiException.unauthorized("Authentification requise.");
            User u = users.findById(Integer.valueOf(jwt.getSubject())).orElseThrow(() -> ApiException.unauthorized("Utilisateur introuvable."));
            String path = "/media/" + folder + "/" + filename;
            List<Candidat> owners = owners(folder, path);
            if (owners.isEmpty() || owners.stream().noneMatch(c -> access.peutVoirCandidat(u, c))) throw ApiException.forbidden("Accès refusé à ce fichier.");
        }
        MediaType type = pdf ? MediaType.APPLICATION_PDF : filename.endsWith(".png") ? MediaType.IMAGE_PNG : MediaType.IMAGE_JPEG;
        return ResponseEntity.ok().contentType(type).header(HttpHeaders.CACHE_CONTROL, "private, max-age=300").body(r);
    }

    private List<Candidat> owners(String folder, String path) {
        return switch (folder) {
            case "cv" -> candidats.findByPathCv(path);
            case "diplomes" -> annexes.findByPathFile(path).stream().map(a -> a.getDiplome().getCandidat()).toList();
            case "postules" -> postulers.findByPathFile(path).stream().map(Postuler::getCandidat).toList();
            default -> List.of();
        };
    }
}

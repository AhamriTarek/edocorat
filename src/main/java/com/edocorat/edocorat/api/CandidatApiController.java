package com.edocorat.edocorat.api;

import com.edocorat.edocorat.config.EdocProperties;
import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import com.edocorat.edocorat.service.CandidatService;
import com.edocorat.edocorat.service.CurrentUser;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

import static com.edocorat.edocorat.api.Dto.m;

/** Espace candidat : informations, parcours, candidatures, notifications, inscription. */
@RestController
@RequestMapping("/api")
@PreAuthorize("hasRole('CANDIDAT')")
public class CandidatApiController {
    private final CurrentUser current;
    private final CandidatService service;
    private final EdocProperties props;
    private final DiplomeRepository diplomes;
    private final SujetRepository sujets;
    private final PostulerRepository postulers;
    private final NotificationRepository notifications;
    private final ExaminerRepository examiners;
    private final InscriptionRepository inscriptions;

    public CandidatApiController(CurrentUser current, CandidatService service, EdocProperties props, DiplomeRepository diplomes,
                                 SujetRepository sujets, PostulerRepository postulers, NotificationRepository notifications,
                                 ExaminerRepository examiners, InscriptionRepository inscriptions) {
        this.current = current; this.service = service; this.props = props; this.diplomes = diplomes; this.sujets = sujets;
        this.postulers = postulers; this.notifications = notifications; this.examiners = examiners; this.inscriptions = inscriptions;
    }

    // ---- informations personnelles
    @GetMapping("/candidat-info/")
    @Transactional(readOnly = true)
    public Map<String, Object> info() { return Dto.candidat(current.candidat()); }

    @PutMapping("/candidat-info/")
    @Transactional
    public Map<String, Object> updateInfo(@RequestParam Map<String, String> params,
                                          @RequestParam(value = "pathPhoto", required = false) MultipartFile pathPhoto,
                                          @RequestParam(value = "pathCv", required = false) MultipartFile pathCv) {
        return Dto.candidat(service.updateInfo(current.candidat(), params, pathPhoto, pathCv));
    }

    // ---- parcours
    @GetMapping("/candidat-parcours/")
    @Transactional(readOnly = true)
    public Map<String, Object> parcours(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        return Paging.ofList(diplomes.findByCandidatOrderById(current.candidat()), Paging.of(limit, offset), Dto::diplome);
    }

    @PostMapping("/candidat-parcours/")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> addDiplome(@RequestParam Map<String, String> params,
                                          @RequestParam(value = "diplomeFile", required = false) MultipartFile diplomeFile,
                                          @RequestParam(value = "releveFile", required = false) MultipartFile releveFile) {
        return Dto.diplome(service.addDiplome(current.candidat(), params, diplomeFile, releveFile));
    }

    @PatchMapping("/candidat-parcours/{id}/")
    @Transactional
    public Map<String, Object> updateDiplome(@PathVariable Long id, @RequestParam Map<String, String> params,
                                             @RequestParam(value = "diplomeFile", required = false) MultipartFile diplomeFile,
                                             @RequestParam(value = "releveFile", required = false) MultipartFile releveFile) {
        return Dto.diplome(service.updateDiplome(current.candidat(), id, params, diplomeFile, releveFile));
    }

    @DeleteMapping("/candidat-parcours/{id}/")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDiplome(@PathVariable Long id) { service.deleteDiplome(current.candidat(), id); }

    // ---- sujets publiés et candidatures
    @GetMapping("/get-published-subjects/")
    @Transactional(readOnly = true)
    public Map<String, Object> published(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        Pageable pg = Paging.of(limit, offset);
        return Paging.result(sujets.findByPublierTrueOrderByIdDesc(pg), pg, Dto::sujet);
    }

    @GetMapping("/candidat-postules/")
    @Transactional(readOnly = true)
    public Map<String, Object> postules(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        return Paging.ofList(postulers.findByCandidatOrderById(current.candidat()), Paging.of(limit, offset), Dto::postuler);
    }

    /** Corps : {sujet: id}. Réponse : {id, sujet: id, pathFile, candidat: id} (l'interface relit « sujet » comme identifiant). */
    @PostMapping("/candidat-postules/")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> postuler(@RequestBody Map<String, Object> body) {
        Object s = body.get("sujet");
        long sujetId;
        try { sujetId = Long.parseLong(String.valueOf(s)); } catch (NumberFormatException e) { throw ApiException.badRequest("Sujet invalide."); }
        Postuler p = service.postuler(current.candidat(), sujetId);
        return m("id", p.getId(), "sujet", p.getSujet().getId(), "pathFile", p.getPathFile(), "candidat", p.getCandidat().getId());
    }

    /** Sans « / » final, comme dans le service Angular. */
    @DeleteMapping("/candidat-postules/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePostule(@PathVariable Long id) { service.deletePostule(current.candidat(), id); }

    @PatchMapping("/candidat-postules/{id}/")
    @Transactional
    public Map<String, Object> updatePostule(@PathVariable Long id, @RequestParam(value = "pathFile", required = false) MultipartFile pathFile) {
        return Dto.postuler(service.updatePostule(current.candidat(), id, pathFile));
    }

    // ---- notifications et inscription
    @GetMapping("/get-candidat-notifications/")
    @Transactional(readOnly = true)
    public Map<String, Object> notifications(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        Candidat c = current.candidat();
        return Paging.ofList(notifications.findByCandidatOrderByCreatedAtDescIdDesc(c), Paging.of(limit, offset), n -> {
            List<Sujet> sujetsCommission = n.getCommission() == null ? List.of()
                    : examiners.findByCommissionOrderById(n.getCommission()).stream().map(Examiner::getSujet).distinct().toList();
            boolean selected = n.getSujet() != null && inscriptions.existsByCandidatAndSujet(c, n.getSujet());
            return Dto.notification(n, sujetsCommission, selected);
        });
    }

    @PostMapping("/add-inscription/{sujetId}/")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> addInscription(@PathVariable Long sujetId) {
        return Dto.inscription(service.addInscription(current.candidat(), sujetId));
    }
}

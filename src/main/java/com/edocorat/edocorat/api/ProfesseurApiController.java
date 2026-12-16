package com.edocorat.edocorat.api;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.*;
import com.edocorat.edocorat.service.*;
import org.springframework.data.domain.Pageable;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import static com.edocorat.edocorat.api.Dto.m;

/** Espace professeur : sujets, candidats, commissions, résultats, inscrits, profil candidat, PV. */
@RestController
@RequestMapping("/api")
@PreAuthorize("hasRole('PROFESSEUR')")
public class ProfesseurApiController {
    private final CurrentUser current;
    private final ProfesseurService service;
    private final PvService pv;
    private final AccessService access;
    private final SujetRepository sujets;
    private final ProfesseurRepository professeurs;
    private final PostulerRepository postulers;
    private final CommissionRepository commissions;
    private final ExaminerRepository examiners;
    private final InscriptionRepository inscriptions;
    private final CandidatRepository candidats;
    private final DiplomeRepository diplomes;

    public ProfesseurApiController(CurrentUser current, ProfesseurService service, PvService pv, AccessService access, SujetRepository sujets,
                                   ProfesseurRepository professeurs, PostulerRepository postulers, CommissionRepository commissions,
                                   ExaminerRepository examiners, InscriptionRepository inscriptions, CandidatRepository candidats, DiplomeRepository diplomes) {
        this.current = current; this.service = service; this.pv = pv; this.access = access; this.sujets = sujets; this.professeurs = professeurs;
        this.postulers = postulers; this.commissions = commissions; this.examiners = examiners; this.inscriptions = inscriptions;
        this.candidats = candidats; this.diplomes = diplomes;
    }

    @GetMapping("/get-professeurs/")
    @Transactional(readOnly = true)
    public Map<String, Object> professeurs(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        return Paging.ofList(professeurs.findAll(), Paging.of(limit, offset), Dto::professeur);
    }

    // ---- sujets
    @GetMapping("/sujets/")
    @Transactional(readOnly = true)
    public Map<String, Object> mesSujets(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        Pageable pg = Paging.of(limit, offset);
        return Paging.result(sujets.findByProfesseurOrderByIdDesc(current.professeur(), pg), pg, Dto::sujet);
    }

    @GetMapping("/sujets/{id}/")
    @Transactional(readOnly = true)
    public Map<String, Object> sujet(@PathVariable Long id) {
        return Dto.sujet(sujets.findByIdAndProfesseur(id, current.professeur()).orElseThrow(() -> ApiException.notFound("Sujet introuvable.")));
    }

    @PostMapping("/sujets/")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> creer(@RequestBody Map<String, Object> body) { return Dto.sujet(service.createSujet(current.professeur(), body)); }

    @PutMapping("/sujets/{id}/")
    public Map<String, Object> modifier(@PathVariable Long id, @RequestBody Map<String, Object> body) { return Dto.sujet(service.updateSujet(current.professeur(), id, body)); }

    @DeleteMapping("/sujets/{id}/")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) { service.deleteSujet(current.professeur(), id); }

    /** PV (PDF) d'un sujet. */
    @GetMapping("/sujets/{id}/pv/")
    public ResponseEntity<byte[]> pv(@PathVariable Long id) {
        Sujet s = service.sujetPourPv(current.professeur(), id);
        byte[] pdf = pv.generer(s);
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"PV_sujet_" + id + ".pdf\"").body(pdf);
    }

    // ---- candidats, commissions, résultats, inscrits
    @GetMapping("/get-professeur-candidats/")
    @Transactional(readOnly = true)
    public Map<String, Object> mesCandidats(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        Pageable pg = Paging.of(limit, offset);
        return Paging.result(postulers.findForProfesseur(current.professeur(), pg), pg, Dto::postuler);
    }

    /** Tableau (et non Result) : l'interface lit « commissions = data ». */
    @GetMapping("/participant/")
    @Transactional(readOnly = true)
    public List<Map<String, Object>> participant() {
        return commissions.findByMembre(current.professeur()).stream().map(c -> Dto.commission(c, service.sujetsDeCommission(c))).toList();
    }

    @GetMapping("/examiner/")
    @Transactional(readOnly = true)
    public Map<String, Object> examiner(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        Pageable pg = Paging.of(limit, offset);
        return Paging.result(examiners.findForMembre(current.professeur(), pg), pg, Dto::examiner);
    }

    /** Notes / décision : corps {noteDossier, noteEntretien, decision, valider}. */
    @PatchMapping("/examiner/{id}/")
    public Map<String, Object> noter(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return Dto.examiner(service.updateExaminer(current.professeur(), id, body));
    }

    /** Notifie les candidats de la commission : corps {type: "COMMISSION" | "RESULTAT"}. */
    @PostMapping("/participant/{id}/notifier/")
    public Map<String, Object> notifier(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String type = String.valueOf(body.getOrDefault("type", "")).trim().toUpperCase();
        return m("notified", service.notifier(current.professeur(), id, type));
    }

    @GetMapping("/inscrits/")
    @Transactional(readOnly = true)
    public Map<String, Object> inscrits(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        Pageable pg = Paging.of(limit, offset);
        return Paging.result(inscriptions.findForProfesseur(current.professeur(), pg), pg, Dto::inscription);
    }

    /** Candidat + diplômes : seulement pour ses candidats ou les candidats de ses commissions. */
    @GetMapping("/get-candidat-profile/{id}")
    @Transactional(readOnly = true)
    public Map<String, Object> profil(@PathVariable Long id) {
        Candidat c = candidats.findById(id).orElseThrow(() -> ApiException.notFound("Candidat introuvable."));
        if (!access.professeurPeutVoir(current.professeur(), c)) throw ApiException.forbidden("Ce candidat n'a pas postulé à vos sujets et n'est pas dans vos commissions.");
        Map<String, Object> r = Dto.candidat(c);
        r.put("diplomes", diplomes.findByCandidatOrderById(c).stream().map(Dto::diplome).toList());
        return r;
    }
}

package com.edocorat.edocorat.api;

import com.edocorat.edocorat.config.EdocProperties;
import com.edocorat.edocorat.repository.*;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import static com.edocorat.edocorat.api.Dto.m;

/** Données publiques de la page d'accueil et configuration lue par l'interface. */
@RestController
@RequestMapping("/api")
public class PublicApiController {
    private final EdocProperties props;
    private final FormationDoctoraleRepository formations;
    private final LaboratoireRepository labos;
    private final CalendrierRepository calendrier;

    public PublicApiController(EdocProperties props, FormationDoctoraleRepository formations, LaboratoireRepository labos, CalendrierRepository calendrier) {
        this.props = props; this.formations = formations; this.labos = labos; this.calendrier = calendrier;
    }

    /** Modèle Config.ts */
    @GetMapping("/get-base-config/")
    public Map<String, Object> config() {
        EdocProperties.Config c = props.getConfig();
        return m("max_sujet_postuler", props.getMaxSujets(),
                "date_debut_postuler_sujet_candidat", c.getDateDebutPostuler(), "date_debut_modifier_sujet_prof", c.getDateDebutModifierSujet(),
                "date_fin_postuler_sujet_candidat", c.getDateFinPostuler(), "date_fin_modifier_sujet_prof", c.getDateFinModifierSujet());
    }

    @GetMapping("/formation-doctorale/")
    @Transactional(readOnly = true)
    public Map<String, Object> formations(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        return Paging.ofList(formations.findAll(), Paging.of(limit, offset), Dto::formation);
    }

    /** Laboratoire.ts */
    @GetMapping("/get_labo_candidat/")
    @Transactional(readOnly = true)
    public Map<String, Object> laboratoires(@RequestParam(required = false) Integer limit, @RequestParam(required = false) Integer offset) {
        return Paging.ofList(labos.findAll(), Paging.of(limit, offset), l -> m("idLaboratoire", l.getId(),
                "idEtablissement", l.getEtablissement().getIdEtablissement(), "idCED", l.getCed().getId(), "initialLabo", l.getInitial(),
                "nomLaboratoire", l.getNomLaboratoire(), "description", l.getDescription(), "pathImage", l.getPathImage(),
                "idProfesseur", l.getDirecteur() == null ? null : l.getDirecteur().getId()));
    }

    /** Calendrier.ts : tableau simple */
    @GetMapping("/get-calendrier/")
    public List<Map<String, Object>> calendrier() {
        return calendrier.findAll().stream().map(c -> m("id", c.getId(), "action", c.getAction(),
                "dateDebut", c.getDateDebut().toString(), "dateFin", c.getDateFin().toString(), "pour", c.getPour())).toList();
    }
}

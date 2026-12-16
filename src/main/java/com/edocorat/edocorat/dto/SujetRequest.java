package com.edocorat.edocorat.dto;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class SujetRequest {
    private String titre;
    private String description;
    private Boolean publier;
    private Long coDirecteurId;
    private Long formationDoctoraleId;
    private Long professeurId;
}

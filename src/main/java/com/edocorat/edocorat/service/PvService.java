package com.edocorat.edocorat.service;

import com.edocorat.edocorat.model.*;
import com.edocorat.edocorat.repository.ExaminerRepository;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.awt.Color;
import java.util.List;
import java.util.stream.Collectors;

/** Procès-verbal (PDF) d'un sujet : sujet, commission(s) et tableau des candidats examinés. */
@Service
public class PvService {
    private final ExaminerRepository examiners;
    public PvService(ExaminerRepository examiners) { this.examiners = examiners; }

    @Transactional(readOnly = true)
    public byte[] generer(Sujet sujet) {
        List<Examiner> lignes = examiners.findBySujetOrderById(sujet);
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document doc = new Document(PageSize.A4, 40, 40, 40, 40);
            PdfWriter.getInstance(doc, out);
            doc.open();
            Font h1 = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16), h2 = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12),
                 txt = FontFactory.getFont(FontFactory.HELVETICA, 10), bold = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10);
            Paragraph titre = new Paragraph("USMBA — E-doctorat", h1); titre.setAlignment(Element.ALIGN_CENTER); doc.add(titre);
            Paragraph sous = new Paragraph("Procès-verbal de la commission de sélection", h2); sous.setAlignment(Element.ALIGN_CENTER); sous.setSpacingAfter(14); doc.add(sous);
            doc.add(new Paragraph("Sujet : " + sujet.getTitre(), bold));
            doc.add(new Paragraph("Directeur de thèse : " + nom(sujet.getProfesseur()) + (sujet.getCoDirecteur() != null ? "   |   Co-directeur : " + nom(sujet.getCoDirecteur()) : ""), txt));
            doc.add(new Paragraph("Formation doctorale : " + sujet.getFormationDoctorale().getTitre(), txt));
            doc.add(new Paragraph(" "));
            lignes.stream().map(Examiner::getCommission).distinct().forEach(c -> {
                doc.add(new Paragraph("Commission du " + c.getDateCommission() + " à " + c.getHeure() + " — " + c.getLieu(), bold));
                doc.add(new Paragraph("Membres : " + c.getProfesseurs().stream().map(this::nom).collect(Collectors.joining(", ")), txt));
                doc.add(new Paragraph(" "));
            });
            if (lignes.isEmpty()) doc.add(new Paragraph("Aucun candidat n'a encore été examiné pour ce sujet.", txt));
            else {
                PdfPTable t = new PdfPTable(new float[]{2f, 3.2f, 1.6f, 1.6f, 1.6f, 2.6f});
                t.setWidthPercentage(100);
                for (String h : List.of("CNE", "Nom et prénom", "Note dossier", "Note entretien", "Moyenne", "Décision")) {
                    PdfPCell cell = new PdfPCell(new Phrase(h, bold)); cell.setBackgroundColor(new Color(220, 230, 240)); cell.setPadding(4); t.addCell(cell);
                }
                for (Examiner e : lignes) {
                    float moy = (e.getNoteDossier() + e.getNoteEntretien()) / 2f;
                    for (String v : List.of(e.getCandidat().getCne(), e.getCandidat().getUser().getLastName() + " " + e.getCandidat().getUser().getFirstName(),
                            String.valueOf(e.getNoteDossier()), String.valueOf(e.getNoteEntretien()), String.format(java.util.Locale.FRANCE, "%.2f", moy),
                            e.getDecision() == null ? "—" : e.getDecision())) {
                        PdfPCell cell = new PdfPCell(new Phrase(v, txt)); cell.setPadding(4); t.addCell(cell);
                    }
                }
                doc.add(t);
            }
            doc.close();
            return out.toByteArray();
        } catch (Exception e) {
            throw new IllegalStateException("Génération du PV impossible", e);
        }
    }

    private String nom(Professeur p) { return p.getUser().getLastName() + " " + p.getUser().getFirstName(); }
}

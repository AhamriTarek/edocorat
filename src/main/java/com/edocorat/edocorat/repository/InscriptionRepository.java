package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface InscriptionRepository extends JpaRepository<Inscription, Long> {
    boolean existsByCandidatAndSujet(Candidat candidat, Sujet sujet);
    @Query("select i from Inscription i where i.sujet.professeur = :prof or i.sujet.coDirecteur = :prof order by i.id desc")
    Page<Inscription> findForProfesseur(@Param("prof") Professeur prof, Pageable pageable);
    List<Inscription> findByPathFile(String pathFile);
}

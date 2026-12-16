package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface PostulerRepository extends JpaRepository<Postuler, Long> {
    List<Postuler> findByCandidatOrderById(Candidat candidat);
    long countByCandidat(Candidat candidat);
    boolean existsByCandidatAndSujet(Candidat candidat, Sujet sujet);
    Optional<Postuler> findByIdAndCandidat(Long id, Candidat candidat);
    @Query("select p from Postuler p where p.sujet.professeur = :prof or p.sujet.coDirecteur = :prof order by p.id desc")
    Page<Postuler> findForProfesseur(@Param("prof") Professeur prof, Pageable pageable);
    @Query("select count(p) > 0 from Postuler p where p.candidat = :cand and (p.sujet.professeur = :prof or p.sujet.coDirecteur = :prof)")
    boolean existsCandidatForProfesseur(@Param("cand") Candidat cand, @Param("prof") Professeur prof);
    boolean existsByPathFile(String pathFile);
    List<Postuler> findByPathFile(String pathFile);
}

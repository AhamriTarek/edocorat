package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface SujetRepository extends JpaRepository<Sujet, Long> {
    Page<Sujet> findByPublierTrueOrderByIdDesc(Pageable pageable);
    Page<Sujet> findByProfesseurOrderByIdDesc(Professeur professeur, Pageable pageable);
    Optional<Sujet> findByIdAndProfesseur(Long id, Professeur professeur);
    long countByProfesseur(Professeur professeur);
}

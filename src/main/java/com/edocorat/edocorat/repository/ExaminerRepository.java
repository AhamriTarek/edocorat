package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface ExaminerRepository extends JpaRepository<Examiner, Long> {
    @Query("select e from Examiner e where e.commission in (select c from Commission c join c.professeurs p where p = :prof) order by e.id desc")
    Page<Examiner> findForMembre(@Param("prof") Professeur prof, Pageable pageable);
    @Query("select count(e) > 0 from Examiner e where e.candidat = :cand and e.commission in (select c from Commission c join c.professeurs p where p = :prof)")
    boolean existsCandidatInCommissionOf(@Param("cand") Candidat cand, @Param("prof") Professeur prof);
    List<Examiner> findByCommissionOrderById(Commission commission);
    List<Examiner> findBySujetOrderById(Sujet sujet);
    boolean existsByCandidatAndSujetAndDecision(Candidat candidat, Sujet sujet, String decision);
    @Query("select count(e) > 0 from Examiner e where e.sujet = :sujet and e.commission in (select c from Commission c join c.professeurs p where p = :prof)")
    boolean existsSujetInCommissionOf(@Param("sujet") Sujet sujet, @Param("prof") Professeur prof);
}

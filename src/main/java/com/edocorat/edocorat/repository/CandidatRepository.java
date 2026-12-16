package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface CandidatRepository extends JpaRepository<Candidat, Long> {
    Optional<Candidat> findByUser(User user);
    boolean existsByCne(String cne);
    java.util.List<Candidat> findByPathCv(String pathCv);
}

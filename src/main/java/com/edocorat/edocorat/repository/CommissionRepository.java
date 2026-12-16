package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface CommissionRepository extends JpaRepository<Commission, Long> {
    @Query("select distinct c from Commission c join c.professeurs p where p = :prof order by c.id")
    List<Commission> findByMembre(@Param("prof") Professeur prof);
    @Query("select count(c) > 0 from Commission c join c.professeurs p where c.id = :id and p = :prof")
    boolean isMembre(@Param("id") Long id, @Param("prof") Professeur prof);
}

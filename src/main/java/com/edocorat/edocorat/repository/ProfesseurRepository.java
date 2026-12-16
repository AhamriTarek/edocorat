package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface ProfesseurRepository extends JpaRepository<Professeur, Long> {
    @Query("select p from Professeur p where p.user is not null and lower(p.user.email) = lower(:email)")
    Optional<Professeur> findByEmail(@Param("email") String email);
    Optional<Professeur> findByUserId(Integer userId);
}

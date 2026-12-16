package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface PaysRepository extends JpaRepository<Pays, Long> {
    Optional<Pays> findFirstByNomIgnoreCase(String nom);
}

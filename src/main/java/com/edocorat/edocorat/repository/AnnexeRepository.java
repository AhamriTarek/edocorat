package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface AnnexeRepository extends JpaRepository<Annexe, Long> {
    boolean existsByPathFile(String pathFile);
    List<Annexe> findByPathFile(String pathFile);
}

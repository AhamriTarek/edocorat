package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface EmailTokenRepository extends JpaRepository<EmailToken, Long> {
    Optional<EmailToken> findByToken(String token);
    Optional<EmailToken> findFirstByEmailIgnoreCaseAndTypeAndVerifiedTrueAndUsedFalseOrderByIdDesc(String email, String type);
}

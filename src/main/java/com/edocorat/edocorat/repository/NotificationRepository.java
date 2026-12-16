package com.edocorat.edocorat.repository;

import com.edocorat.edocorat.model.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByCandidatOrderByCreatedAtDescIdDesc(Candidat candidat);
    boolean existsByCandidatAndCommissionAndSujetAndType(Candidat candidat, Commission commission, Sujet sujet, String type);
}

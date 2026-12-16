package com.edocorat.edocorat.service;

import com.edocorat.edocorat.config.EdocProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.LocalDateTime;

/** edoc.mail.mode=console : le message est écrit dans les logs ET dans logs/mails.log (aucun envoi réel). */
@Service
@ConditionalOnProperty(name = "edoc.mail.mode", havingValue = "console", matchIfMissing = true)
public class ConsoleMailService implements MailService {
    private static final Logger log = LoggerFactory.getLogger(ConsoleMailService.class);
    private final Path file;

    public ConsoleMailService(EdocProperties props) { this.file = Path.of(props.getMail().getLogFile()); }

    @Override
    public synchronized void send(String to, String subject, String body) {
        String text = "[" + LocalDateTime.now() + "] À : " + to + "\n  Objet : " + subject + "\n  " + body.replace("\n", "\n  ") + "\n\n";
        log.info("E-MAIL (mode console)\n{}", text);
        try {
            if (file.getParent() != null) Files.createDirectories(file.getParent());
            Files.writeString(file, text, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.APPEND);
        } catch (IOException e) {
            log.warn("Impossible d'écrire {} : {}", file, e.getMessage());
        }
    }
}

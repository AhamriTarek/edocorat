package com.edocorat.edocorat.service;

/** Envoi d'e-mails (mode « console » en développement ; un vrai SMTP pourra être branché plus tard). */
public interface MailService {
    void send(String to, String subject, String body);
}

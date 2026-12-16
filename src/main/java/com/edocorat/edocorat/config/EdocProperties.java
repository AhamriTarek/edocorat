package com.edocorat.edocorat.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/** Propriétés « edoc.* » (voir application.properties). */
@Component
@ConfigurationProperties(prefix = "edoc")
@Getter @Setter
public class EdocProperties {
    private String frontendUrl = "http://localhost:5173";
    private String uploadsDir = "uploads";
    private long maxFileBytes = 5L * 1024 * 1024;
    private int maxSujets = 3;
    private int tokenHours = 24;
    private Jwt jwt = new Jwt();
    private Mail mail = new Mail();
    private Google google = new Google();
    private Config config = new Config();

    @Getter @Setter public static class Jwt { private String secret = ""; private int accessMinutes = 30; private int refreshHours = 24; }
    @Getter @Setter public static class Mail { private String mode = "console"; private String logFile = "logs/mails.log"; }
    @Getter @Setter public static class Google { private String clientId = ""; }
    @Getter @Setter public static class Config {
        private String dateDebutPostuler = "2020/01/01";
        private String dateFinPostuler = "2099/12/31";
        private String dateDebutModifierSujet = "2020/01/01";
        private String dateFinModifierSujet = "2099/12/31";
    }
}

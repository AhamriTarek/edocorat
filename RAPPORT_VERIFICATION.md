# Rapport de vérification — eDoctorat (étape « Gestion plus fine : les rôles »)

> Audit + corrections + exécution. Base : **MySQL**. Mot de passe **jamais affiché** (`***`). Dernière mise à jour : 2026-11-24.

## 1. Résumé (≤ 5 lignes)
- Code conforme au TP (adaptations Boot 4 / Security 7, table `auth_user`, id `Integer`, rôles `ROLE_*`) ; MySQL, OAuth2 (sans config), `WebSecurityConfig` = code exact du TP, `username` unique.
- **Interception TLS contournée proprement (Plan A)** via `.mvn/jvm.config` (`trustStoreType=Windows-ROOT`).
- **TOUS les tests passent** : `mvn clean test` → Tests run: 5, Failures: 0, Errors: 0.
- **Les 9 cas de rôles sont VÉRIFIÉS (JUnit + HTTP réel)** : admin 200/200/200, user 403/200/200, candidat 403/403/403 ; `/logout` fonctionne.
- **Pages publiques `/` et `/home` ajoutées** (HomeController) → accessibles sans connexion (200), sans toucher au `SecurityFilterChain`.

## 2. Environnement
| Élément | Valeur |
|---|---|
| JDK (Maven) | **21.0.11** (Temurin) ; pas de JDK 25 |
| Maven | **3.9.14** |
| Spring Boot | **4.0.0** (Tomcat 11.0.14, Hibernate ORM 7.1.8) |
| Spring Security | **7.0.0** |
| MySQL (serveur) | **8.0.44** (`MySQLDialect`), port 3306 |
| Client MySQL | `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe` |
| Driver JDBC | **mysql-connector-j 9.5.0** (géré par Boot 4) |
| java.version (projet) | **21** (adapté depuis 25) |
| Base | `edocorat_db` (tables créées, peuplées) |

## 3. Arborescence commentée (src/)
```
src/main/java/com/edocorat/edocorat/
├── EdocoratApplication.java              @SpringBootApplication — package de base
├── annotation/IsAccepted.java            @PreAuthorize("hasRole('USER')")
├── config/WebSecurityConfig.java         SecurityFilterChain (code TP) + PasswordEncoder + @EnableMethodSecurity + InMemory commenté
├── config/DataInitializer.java           CommandLineRunner : rôles + utilisateurs de test par JPA
├── controller/RoleTestController.java    @RestController : /test/admin|user|accepted|me
├── controller/HomeController.java        (AJOUTÉ) @RestController : / et /home (pages publiques)
├── model/User.java                       Entité auth_user, UserDetails, Serializable ; getAuthorities()
├── model/Role.java                       Entité roles (role_id, name)
├── repository/UserRepository.java        JpaRepository<User, Integer> + findByUsername
├── repository/RoleRepository.java        JpaRepository<Role, Integer> + findByName
└── service/MyUserDetailsService.java     UserDetailsService (base)
src/main/resources/application.properties Config DataSource MySQL + JPA
.mvn/jvm.config                           (AJOUTÉ session préc.) truststore Windows pour le TLS
src/test/.../RoleTestControllerTest.java  @SpringBootTest + @AutoConfigureMockMvc : 4 tests (9 cas + anonyme)
src/test/.../EdocoratApplicationTests.java @SpringBootTest contextLoads
```
- Packages sous `com.edocorat.edocorat` → scannés. ✔ — Aucun doublon. ✔ — Aucun `javax.*`. ✔ — `InMemoryUserDetailsManager` uniquement en commentaire. ✔
- Mineur : `.mvn/wrapper/maven-wrapper.properties` absent → `./mvnw` cassé.

## 4. Tableau de conformité A → J
| Bloc | Objet | Statut | Fichier:ligne | Commentaire |
|---|---|---|---|---|
| **A** | Dépendances pom | **CONFORME / ADAPTÉ** | pom.xml:33-80 | security(43), oauth2-client(47), security-test(77), driver MySQL(57-59). `web`→`webmvc`, `starter-test`→split. |
| **B** | WebSecurityConfig | **CONFORME / ADAPTÉ** | WebSecurityConfig.java:17-31, 38-53 | `SecurityFilterChain` = **code exact du TP** ; InMemory **commenté** ; `@EnableMethodSecurity`(14). Non modifié cette session. |
| **C** | User | **CONFORME / ADAPTÉ** | User.java:16-59 | `UserDetails, Serializable` ; `username unique=true`(28) ; `getAuthorities()` identique au TP. |
| **D** | UserRepository | **ADAPTÉ** | UserRepository.java:6-8 | `findByUsername` ✔ ; `<User, Integer>`. |
| **E** | MyUserDetailsService | **CONFORME** | MyUserDetailsService.java:10-27 | `@Service`, `loadUserByUsername` ✔. |
| **F** | Mots de passe | **CONFORME / ADAPTÉ** | DataInitializer.java:38-41 | `"{bcrypt}"+encode()` (vérifié : `{bcrypt}$2a$`). |
| **G** | Role | **CONFORME** | Role.java:7-22 | Identique au TP. |
| **H** | RoleRepository | **CONFORME** | RoleRepository.java:6-8 | `JpaRepository<Role, Integer>` + `findByName`. |
| **I** | @IsAccepted | **CONFORME** | IsAccepted.java:9-13 | Identique au TP. |
| **J** | Rôles/users par JPA | **CONFORME / ADAPTÉ** | DataInitializer.java:30-67 | `ROLE_ADMIN`/`ROLE_USER` + admin/user/candidat (vérifié en base). |

## 5. Adaptations (vs TP)
`@EnableMethodSecurity` · pas de `WebSecurityConfigurerAdapter` · starters Boot 4 · driver MySQL · URL → `edocorat_db` · table `auth_user` · id `Integer` · `java.version=21` · `ddl-auto=update` · rôles `ROLE_*` · getters/setters + Lombok · `PasswordEncoder` délégant · `oauth2-client` sans config · `.mvn/jvm.config` (truststore Windows) · **`HomeController` ajouté** (pages publiques `/` et `/home`, absentes du projet) · **test converti en `@SpringBootTest + @AutoConfigureMockMvc`** (voir §6/§8).

## 6. Vérifications exécutables

### TLS — Plan A (rappel)
`.mvn/jvm.config` : `-Djavax.net.ssl.trustStoreType=Windows-ROOT` → Maven utilise le magasin Windows ; plus aucune erreur PKIX. Aucune désactivation TLS.

### Étape 3a — `mvn clean test` (tous les tests, MySQL requis)
```
mvn clean test
[INFO] Running com.edocorat.edocorat.controller.RoleTestControllerTest
[INFO] Tests run: 4, Failures: 0, Errors: 0, Skipped: 0   -- RoleTestControllerTest
[INFO] Running com.edocorat.edocorat.EdocoratApplicationTests
[INFO] Tests run: 1, Failures: 0, Errors: 0, Skipped: 0   -- EdocoratApplicationTests
[INFO] Tests run: 5, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```
`RoleTestControllerTest` (4 tests) : admin (200/200/200), user (403/200/200), candidat sans rôle (403/403/403), anonyme → `/test/admin` = 302. `EdocoratApplicationTests` : `contextLoads` OK.

> **Pourquoi `@SpringBootTest` et non `@WebMvcTest`** : sous Boot 4, la tranche `@WebMvcTest` n'applique pas automatiquement le configurateur `springSecurity()` de spring-security-test ; `@WithMockUser` (et `.with(user(...))`) n'étaient donc pas pris en compte → requêtes anonymes → 302 (cf. historique). Avec le contexte complet `@SpringBootTest` + `@AutoConfigureMockMvc`, `springSecurity()` est appliqué et les post-processors `.with(user(...))` fonctionnent. Les rôles sont fournis **par requête** (aucune dépendance à des données en base pour le test).

### Étape 3b — Vérifications HTTP (application lancée sur 8080)
```
GET /                      -> HTTP 200          (page d'accueil publique, plus de redirection)
GET /home                  -> HTTP 200          (page publique)
GET /test/admin (anonyme)  -> HTTP 302 -> /login
login admin                -> HTTP 302 (succès)
GET /test/me (connecté)    -> HTTP 200  -> "admin | Authorities : [ROLE_ADMIN, ROLE_USER, FACTOR_PASSWORD]"
POST /logout (+ _csrf)     -> HTTP 302 -> /login?logout
GET /test/me (après logout)-> HTTP 302 -> /login   (session invalidée)
```
Les 9 cas de rôles (HTTP réel, session + CSRF) : **identiques à l'attendu** (voir §7).

## 7. Tableau des tests de rôles
| Utilisateur | /test/admin | /test/user | /test/accepted |
|---|---|---|---|
| admin | **200** ✅ | **200** ✅ | **200** ✅ |
| user | **403** ✅ | **200** ✅ | **200** ✅ |
| candidat | **403** ✅ | **403** ✅ | **403** ✅ |

**Moyen : VÉRIFIÉ (JUnit + HTTP réel).** JUnit = `RoleTestControllerTest` (4 tests verts, post-processors `.with(user(...))`). HTTP réel = requêtes contre l'application lancée (login formulaire + CSRF + session sur `http://localhost:8080`). Les deux concordent avec l'attendu.

## 8. Problèmes (par gravité)
### Mineur
1. **IDE compile en Java 25** (class file 69) alors que Maven/JDK = 21 → échec Surefire. *Correction* : faire `mvn clean` avant un build Maven (déjà fait ici), ou régler le JDK de l'IDE sur 21, ou installer un JDK 25 et remettre `java.version=25`.
2. **Wrapper Maven cassé** (`.mvn/wrapper/maven-wrapper.properties` absent) → `mvn -N wrapper:wrapper` ou utiliser le `mvn` système.
3. **`java.version=21`** temporaire (remettre 25 après installation d'un JDK 25).

### Note (pas une erreur)
- **`FACTOR_PASSWORD`** dans les authorities (`/test/me`) : autorité ajoutée **automatiquement par Spring Security 7** (modèle d'authentification par facteurs, `FactorGrantedAuthority`). Ce n'est **pas** une erreur et n'affecte pas `hasRole(...)` / `@Secured`.

### Résolus (étaient bloquants/importants)
- ~~Interception TLS~~ → Plan A (`.mvn/jvm.config`).
- ~~Base `edoctor` inexistante~~ → URL → `edocorat_db`.
- ~~Runtime non exécutable~~ → application démarrée, 9 cas vérifiés.
- ~~`RoleTestControllerTest` échouait (302, `@WebMvcTest`)~~ → converti en `@SpringBootTest + @AutoConfigureMockMvc` + post-processors : **4 tests verts**.
- ~~Pas de page `/` et `/home`~~ → `HomeController` ajouté : `/` et `/home` → 200 sans connexion.

## 9. Éléments pour le compte rendu
**Lignes à montrer** : WebSecurityConfig.java:17-31 / 38-53 / 14 ; User.java:20/28/37-43/48-58 ; repos 6-8 ; MyUserDetailsService.java:19-26 ; Role.java:7-22 ; IsAccepted.java:9-13 ; DataInitializer.java:30-67 ; RoleTestController.java:14-37 ; HomeController.java ; application.properties:1-5 (mdp masqué) ; `.mvn/jvm.config` ; RoleTestControllerTest.java.
**Captures d'écran** :
- **page d'accueil `/` accessible sans connexion** (HTTP 200, « Bienvenue sur eDoctorat ») — et `/home` ;
- page de login ; échec de login (`/login?error`) ;
- admin → 200 (+ `/test/me` = `ROLE_ADMIN, ROLE_USER`) ; user → 403/200/200 ; candidat → 403/403/403 ;
- logout (`/login?logout`) ;
- tables `roles`/`auth_user`/`users_roles` dans MySQL Workbench ;
- logs Hibernate du 1er démarrage (base vide : `create table` + `insert`) ;
- résultat `mvn clean test` (Tests run: 5, Failures: 0).

## 10. Fichiers de cette session (diffs)

### Créé — `src/main/java/com/edocorat/edocorat/controller/HomeController.java`
```java
@RestController
public class HomeController {
    @GetMapping(value = {"/", "/home"}, produces = MediaType.TEXT_HTML_VALUE)
    public String home(HttpServletRequest request) {
        CsrfToken token = (CsrfToken) request.getAttribute("_csrf");
        String csrfField = (token != null)
                ? "<input type=\"hidden\" name=\"" + token.getParameterName() + "\" value=\"" + token.getToken() + "\"/>" : "";
        return "<!DOCTYPE html><html lang=\"fr\"><head><meta charset=\"UTF-8\"><title>eDoctorat</title></head>"
             + "<body><h1>Bienvenue sur eDoctorat</h1><p>Page d'accueil publique de l'application.</p><ul>"
             + "<li><a href=\"/test/me\">Se connecter</a></li>"
             + "<li><form method=\"post\" action=\"/logout\" style=\"display:inline\">" + csrfField
             + "<button type=\"submit\">Se déconnecter (/logout)</button></form></li>"
             + "</ul></body></html>";
    }
}
```
> `@RestController` (Thymeleaf absent du pom, non ajouté). `produces=text/html` pour l'affichage. Logout en **formulaire POST + CSRF** (le logout par défaut de Spring Security est POST protégé CSRF) → fonctionne depuis le navigateur. Ne touche pas au `SecurityFilterChain`.

### Modifié — `src/test/java/com/edocorat/edocorat/controller/RoleTestControllerTest.java`
```diff
-@WebMvcTest(RoleTestController.class)
-@Import(WebSecurityConfig.class)
+@SpringBootTest
+@AutoConfigureMockMvc
 class RoleTestControllerTest {
     @Autowired
     private MockMvc mvc;

-    @Test @WithMockUser(username = "admin", roles = {"ADMIN", "USER"})
-    void admin_accedeATout() throws Exception {
-        mvc.perform(get("/test/admin")).andExpect(status().isOk());
-        mvc.perform(get("/test/user")).andExpect(status().isOk());
-        mvc.perform(get("/test/accepted")).andExpect(status().isOk());
-    }
+    @Test
+    void admin_accedeATout() throws Exception {
+        mvc.perform(get("/test/admin").with(user("admin").roles("ADMIN","USER"))).andExpect(status().isOk());
+        mvc.perform(get("/test/user").with(user("admin").roles("ADMIN","USER"))).andExpect(status().isOk());
+        mvc.perform(get("/test/accepted").with(user("admin").roles("ADMIN","USER"))).andExpect(status().isOk());
+    }
     ... (idem pour user -> roles("USER"), candidat -> authorities() vide)
+    @Test                                  // 10e cas ajouté
+    void anonyme_redirigeVersLogin() throws Exception {
+        mvc.perform(get("/test/admin")).andExpect(status().isFound()); // 302
+    }
```
Imports changés : `+ @SpringBootTest`, `+ AutoConfigureMockMvc` (`org.springframework.boot.webmvc.test.autoconfigure`), `+ SecurityMockMvcRequestPostProcessors.user` ; retrait de `@WithMockUser`, `@WebMvcTest`, `@Import(WebSecurityConfig)`. **Valeurs attendues inchangées.**

### Fichiers du TP : NON modifiés
`WebSecurityConfig`, `User`, `Role`, `UserRepository`, `RoleRepository`, `MyUserDetailsService`, `IsAccepted`, `DataInitializer`, `RoleTestController` — intacts.

### Rappel (sessions précédentes)
`.mvn/jvm.config` (créé) ; `pom.xml` (mysql-connector-j + oauth2-client) ; `application.properties` (URL `edocorat_db`) ; `WebSecurityConfig.java` (code TP + InMemory commenté) ; `User.java` (`username unique`).

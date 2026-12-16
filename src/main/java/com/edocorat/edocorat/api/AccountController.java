package com.edocorat.edocorat.api;

import com.edocorat.edocorat.service.AccountService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class AccountController {
    private final AccountService accounts;
    public AccountController(AccountService accounts) { this.accounts = accounts; }

    @PostMapping("/confirm-email/")
    public Map<String, Object> confirmEmail(@RequestBody Map<String, Object> body) { accounts.confirmEmail(body); return Dto.m(); }

    @PostMapping("/verify-token/")
    public Map<String, Object> verifyToken(@RequestBody Map<String, Object> body) { return accounts.verifyToken(AuthController.str(body.get("token"))); }

    @PostMapping("/register/candidat/")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> register(@RequestBody Map<String, Object> body) { accounts.registerCandidat(body); return Dto.m(); }

    @PostMapping("/request-password-reset/")
    public Map<String, Object> requestReset(@RequestBody Map<String, Object> body) { accounts.requestPasswordReset(body); return Dto.m(); }

    @PatchMapping("/perform-password-reset/")
    public Map<String, Object> performReset(@RequestBody Map<String, Object> body) { accounts.performPasswordReset(body); return Dto.m(); }
}

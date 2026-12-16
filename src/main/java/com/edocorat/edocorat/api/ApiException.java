package com.edocorat.edocorat.api;

import org.springframework.http.HttpStatus;
import java.util.Map;

/** Erreur métier renvoyée en JSON : {status, detail, code?, errors?}. */
public class ApiException extends RuntimeException {
    private final HttpStatus status;
    private final String code;
    private final Map<String, String> errors;

    public ApiException(HttpStatus status, String message) { this(status, message, null, null); }
    public ApiException(HttpStatus status, String message, String code) { this(status, message, code, null); }
    public ApiException(HttpStatus status, String message, String code, Map<String, String> errors) {
        super(message); this.status = status; this.code = code; this.errors = errors;
    }
    public HttpStatus getStatus() { return status; }
    public String getCode() { return code; }
    public Map<String, String> getErrors() { return errors; }

    public static ApiException badRequest(String m) { return new ApiException(HttpStatus.BAD_REQUEST, m); }
    public static ApiException forbidden(String m) { return new ApiException(HttpStatus.FORBIDDEN, m); }
    public static ApiException notFound(String m) { return new ApiException(HttpStatus.NOT_FOUND, m); }
    public static ApiException conflict(String m, String code) { return new ApiException(HttpStatus.CONFLICT, m, code); }
    public static ApiException unauthorized(String m) { return new ApiException(HttpStatus.UNAUTHORIZED, m); }
}

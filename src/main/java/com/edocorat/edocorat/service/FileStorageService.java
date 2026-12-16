package com.edocorat.edocorat.service;

import com.edocorat.edocorat.api.ApiException;
import com.edocorat.edocorat.config.EdocProperties;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Set;
import java.util.UUID;

/**
 * Stockage dans uploads/{photos,cv,diplomes,postules}/ sous des noms aléatoires (UUID).
 * Le type est vérifié sur le CONTENU (signature) et non sur l'extension : PNG/JPEG pour les photos, PDF pour le reste.
 */
@Service
public class FileStorageService {
    public static final Set<String> FOLDERS = Set.of("photos", "cv", "diplomes", "postules");
    private final Path root;
    private final long maxBytes;

    public FileStorageService(EdocProperties props) {
        this.root = Path.of(props.getUploadsDir()).toAbsolutePath().normalize();
        this.maxBytes = props.getMaxFileBytes();
    }

    /** Enregistre le fichier et renvoie son chemin public « /media/<dossier>/<uuid>.<ext> ». */
    public String store(MultipartFile file, String folder) {
        if (!FOLDERS.contains(folder)) throw new IllegalArgumentException("Dossier inconnu : " + folder);
        if (file == null || file.isEmpty()) throw ApiException.badRequest("Fichier vide.");
        if (file.getSize() > maxBytes) throw new ApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "Le fichier dépasse la taille maximale de 5 Mo.", "file_too_large");
        try {
            byte[] bytes = file.getBytes();
            String ext = detectExtension(bytes, "photos".equals(folder));
            Path dir = root.resolve(folder);
            Files.createDirectories(dir);
            String name = UUID.randomUUID() + "." + ext;
            Files.write(dir.resolve(name), bytes);
            return "/media/" + folder + "/" + name;
        } catch (IOException e) {
            throw new ApiException(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR, "Impossible d'enregistrer le fichier.");
        }
    }

    private String detectExtension(byte[] b, boolean image) {
        if (image) {
            if (b.length > 8 && (b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G') return "png";
            if (b.length > 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) return "jpg";
            throw new ApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "La photo doit être une image JPG ou PNG valide.", "invalid_file_type");
        }
        if (b.length > 5 && b[0] == '%' && b[1] == 'P' && b[2] == 'D' && b[3] == 'F' && b[4] == '-') return "pdf";
        throw new ApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "Le fichier doit être un PDF valide.", "invalid_file_type");
    }

    /** Résout « /media/<dossier>/<nom> » en ressource, ou null si le chemin est invalide / absent. */
    public Resource load(String folder, String filename) {
        if (!FOLDERS.contains(folder) || filename.contains("/") || filename.contains("\\") || filename.contains("..")) return null;
        Path p = root.resolve(folder).resolve(filename).normalize();
        if (!p.startsWith(root) || !Files.isRegularFile(p)) return null;
        return new FileSystemResource(p);
    }

    public void deleteQuietly(String publicPath) {
        if (publicPath == null || !publicPath.startsWith("/media/")) return;
        String[] parts = publicPath.substring(7).split("/");
        if (parts.length != 2) return;
        Resource r = load(parts[0], parts[1]);
        if (r != null) { try { Files.deleteIfExists(r.getFile().toPath()); } catch (IOException ignored) { } }
    }
}

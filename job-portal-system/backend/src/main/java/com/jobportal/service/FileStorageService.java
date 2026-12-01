package com.jobportal.service;

import com.jobportal.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

/** Stores resumes on disk under <upload-dir>/resumes. The relative path is saved in the database. */
@Service
public class FileStorageService {
    private final Path root;

    public FileStorageService(@Value("${app.upload-dir:uploads}") String dir) throws IOException {
        root = Paths.get(dir).toAbsolutePath().normalize();
        Files.createDirectories(root.resolve("resumes"));
    }

    public String saveResume(MultipartFile file) {
        if (file == null || file.isEmpty()) throw new IllegalArgumentException("Resume file is required");
        String original = StringUtils.cleanPath(file.getOriginalFilename() == null ? "resume" : file.getOriginalFilename());
        String ext = original.contains(".") ? original.substring(original.lastIndexOf('.') + 1).toLowerCase() : "";
        if (!List.of("pdf", "doc", "docx").contains(ext))
            throw new IllegalArgumentException("Resume must be a PDF, DOC or DOCX file");
        String relative = "resumes/" + UUID.randomUUID() + "." + ext;
        try {
            Files.copy(file.getInputStream(), root.resolve(relative), StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new IllegalStateException("Could not store resume", e);
        }
        return relative;
    }

    public Resource load(String relative) {
        Path p = root.resolve(relative).normalize();
        if (!p.startsWith(root) || !Files.exists(p)) throw new ResourceNotFoundException("Resume file not found");
        return new FileSystemResource(p);
    }

    public void delete(String relative) {
        try { Files.deleteIfExists(root.resolve(relative).normalize()); } catch (IOException ignored) { }
    }
}

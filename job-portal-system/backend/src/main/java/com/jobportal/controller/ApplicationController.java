package com.jobportal.controller;

import com.jobportal.entity.ApplicationStatus;
import com.jobportal.entity.JobApplication;
import com.jobportal.service.ApplicationService;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController @RequestMapping("/api/applications")
public class ApplicationController {
    private final ApplicationService service;
    public ApplicationController(ApplicationService s) { service = s; }

    /** multipart/form-data: jobId, candidateId, coverNote (optional), resume (file) */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE) @ResponseStatus(HttpStatus.CREATED)
    public JobApplication apply(@RequestParam Long jobId, @RequestParam Long candidateId,
                                @RequestParam(required = false) String coverNote,
                                @RequestParam("resume") MultipartFile resume) {
        return service.apply(jobId, candidateId, coverNote, resume);
    }

    @GetMapping("/candidate/{id}") public List<JobApplication> forCandidate(@PathVariable Long id) { return service.forCandidate(id); }
    @GetMapping("/company/{id}") public List<JobApplication> forCompany(@PathVariable Long id) { return service.forCompany(id); }
    @GetMapping("/job/{id}") public List<JobApplication> forJob(@PathVariable Long id) { return service.forJob(id); }

    @PutMapping("/{id}/status")
    public JobApplication status(@PathVariable Long id, @RequestParam ApplicationStatus status) { return service.updateStatus(id, status); }

    @GetMapping("/{id}/resume")
    public ResponseEntity<Resource> resume(@PathVariable Long id) {
        JobApplication a = service.find(id);
        Resource file = service.loadResume(a);
        String name = a.getResumeOriginalName().replace("\"", "");
        return ResponseEntity.ok()
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + name + "\"")
            .contentType(MediaType.APPLICATION_OCTET_STREAM)
            .body(file);
    }
}

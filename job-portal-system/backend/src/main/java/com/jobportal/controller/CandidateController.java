package com.jobportal.controller;

import com.jobportal.entity.Candidate;
import com.jobportal.service.CandidateService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController @RequestMapping("/api/candidates")
public class CandidateController {
    private final CandidateService service;
    public CandidateController(CandidateService s) { service = s; }

    @GetMapping public List<Candidate> all() { return service.findAll(); }
    @GetMapping("/{id}") public Candidate one(@PathVariable Long id) { return service.findById(id); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}

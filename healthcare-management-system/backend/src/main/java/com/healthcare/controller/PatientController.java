package com.healthcare.controller;

import com.healthcare.entity.Patient;
import com.healthcare.service.PatientService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/patients")
public class PatientController {
    private final PatientService service;
    public PatientController(PatientService s) { service = s; }

    @GetMapping public List<Patient> all() { return service.findAll(); }
    @GetMapping("/{id}") public Patient one(@PathVariable Long id) { return service.findById(id); }
}

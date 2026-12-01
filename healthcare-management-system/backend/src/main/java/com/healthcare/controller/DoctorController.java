package com.healthcare.controller;

import com.healthcare.dto.DoctorRequest;
import com.healthcare.entity.Doctor;
import com.healthcare.service.DoctorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/doctors")
public class DoctorController {
    private final DoctorService service;
    public DoctorController(DoctorService s) { service = s; }

    @GetMapping public List<Doctor> all() { return service.findAll(); }
    @GetMapping("/search") public List<Doctor> search(@RequestParam(required = false) String q) { return service.search(q); }
    @GetMapping("/{id}") public Doctor one(@PathVariable Long id) { return service.findById(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Doctor add(@Valid @RequestBody DoctorRequest r) { return service.create(r); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}

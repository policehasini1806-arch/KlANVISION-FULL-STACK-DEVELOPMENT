package com.healthcare.controller;

import com.healthcare.dto.*;
import com.healthcare.entity.*;
import com.healthcare.repository.*;
import com.healthcare.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final PatientRepository patients;
    private final DoctorRepository doctors;
    private final PatientService patientService;
    private final PasswordEncoder enc;

    public AuthController(UserRepository u, PatientRepository p, DoctorRepository d, PatientService ps, PasswordEncoder e) {
        users = u; patients = p; doctors = d; patientService = ps; enc = e;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest r) {
        User u = users.findByEmail(r.email())
            .filter(x -> enc.matches(r.password(), x.getPassword()))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        Long profileId = null; String name = "Admin";
        if (u.getRole() == Role.PATIENT) {
            Patient p = patients.findByUserId(u.getId()).orElseThrow();
            profileId = p.getId(); name = p.getName();
        } else if (u.getRole() == Role.DOCTOR) {
            Doctor d = doctors.findByUserId(u.getId()).orElseThrow();
            profileId = d.getId(); name = d.getName();
        }
        return new AuthResponse(u.getId(), u.getRole().name(), profileId, name, u.getEmail());
    }

    @PostMapping("/register") @ResponseStatus(HttpStatus.CREATED)
    public Patient register(@Valid @RequestBody PatientRequest r) { return patientService.register(r); }
}

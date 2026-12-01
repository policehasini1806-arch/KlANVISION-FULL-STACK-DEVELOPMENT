package com.healthcare.service;

import com.healthcare.dto.PatientRequest;
import com.healthcare.entity.*;
import com.healthcare.exception.*;
import com.healthcare.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class PatientService {
    private final PatientRepository patients;
    private final UserRepository users;
    private final PasswordEncoder enc;

    public PatientService(PatientRepository p, UserRepository u, PasswordEncoder e) { patients = p; users = u; enc = e; }

    @Transactional
    public Patient register(PatientRequest r) {
        if (users.existsByEmail(r.email())) throw new ConflictException("Email already registered");
        User u = new User();
        u.setEmail(r.email()); u.setPassword(enc.encode(r.password())); u.setRole(Role.PATIENT);
        users.save(u);
        Patient p = new Patient();
        p.setUser(u); p.setName(r.name()); p.setEmail(r.email());
        p.setPhone(r.phone()); p.setAge(r.age()); p.setGender(r.gender());
        return patients.save(p);
    }
    public List<Patient> findAll() { return patients.findAll(); }
    public Patient findById(Long id) {
        return patients.findById(id).orElseThrow(() -> new ResourceNotFoundException("Patient not found"));
    }
}

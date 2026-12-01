package com.healthcare.service;

import com.healthcare.dto.DoctorRequest;
import com.healthcare.entity.*;
import com.healthcare.exception.*;
import com.healthcare.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class DoctorService {
    private final DoctorRepository doctors;
    private final UserRepository users;
    private final AppointmentRepository appointments;
    private final PasswordEncoder enc;

    public DoctorService(DoctorRepository d, UserRepository u, AppointmentRepository a, PasswordEncoder e) {
        doctors = d; users = u; appointments = a; enc = e;
    }

    @Transactional
    public Doctor create(DoctorRequest r) {
        if (users.existsByEmail(r.email())) throw new ConflictException("Email already registered");
        String pwd = (r.password() == null || r.password().isBlank()) ? "doctor123" : r.password();
        if (pwd.length() < 6) throw new IllegalArgumentException("Password must be at least 6 characters");
        User u = new User();
        u.setEmail(r.email()); u.setPassword(enc.encode(pwd)); u.setRole(Role.DOCTOR);
        users.save(u);
        Doctor d = new Doctor();
        d.setUser(u); d.setName(r.name()); d.setSpecialization(r.specialization());
        d.setExperience(r.experience()); d.setContact(r.contact()); d.setEmail(r.email());
        return doctors.save(d);
    }
    public List<Doctor> findAll() { return doctors.findAll(); }
    public List<Doctor> search(String q) { return q == null || q.isBlank() ? doctors.findAll() : doctors.search(q.trim()); }
    public Doctor findById(Long id) {
        return doctors.findById(id).orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));
    }
    @Transactional
    public void delete(Long id) {
        Doctor d = findById(id);
        if (appointments.existsByDoctorId(id)) throw new ConflictException("Doctor has appointments and cannot be deleted");
        doctors.delete(d);
        users.delete(d.getUser());
    }
}

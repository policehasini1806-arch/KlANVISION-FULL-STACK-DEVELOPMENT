package com.jobportal.service;

import com.jobportal.dto.CandidateRequest;
import com.jobportal.entity.Candidate;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.exception.ConflictException;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.CandidateRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CandidateService {
    private final CandidateRepository candidates;
    private final UserRepository users;
    private final ApplicationRepository applications;
    private final FileStorageService storage;
    private final PasswordEncoder enc;

    public CandidateService(CandidateRepository c, UserRepository u, ApplicationRepository a, FileStorageService s, PasswordEncoder e) {
        candidates = c; users = u; applications = a; storage = s; enc = e;
    }

    @Transactional
    public Candidate register(CandidateRequest r) {
        if (users.existsByEmail(r.email())) throw new ConflictException("Email already registered");
        User u = new User();
        u.setEmail(r.email()); u.setPassword(enc.encode(r.password())); u.setRole(Role.CANDIDATE);
        users.save(u);
        Candidate c = new Candidate();
        c.setUser(u); c.setName(r.name()); c.setEmail(r.email()); c.setPhone(r.phone());
        c.setSkills(r.skills()); c.setEducation(r.education()); c.setExperience(r.experience());
        return candidates.save(c);
    }
    public List<Candidate> findAll() { return candidates.findAll(); }
    public Candidate findById(Long id) {
        return candidates.findById(id).orElseThrow(() -> new ResourceNotFoundException("Candidate not found"));
    }

    @Transactional
    public void delete(Long id) {
        Candidate c = findById(id);
        List<JobApplication> apps = applications.findByCandidateId(id);
        apps.forEach(a -> storage.delete(a.getResumePath()));
        applications.deleteAll(apps);
        candidates.delete(c);
        users.delete(c.getUser());
    }
}

package com.jobportal.service;

import com.jobportal.dto.CompanyRequest;
import com.jobportal.entity.Company;
import com.jobportal.entity.Job;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.exception.ConflictException;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.repository.CompanyRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CompanyService {
    private final CompanyRepository companies;
    private final UserRepository users;
    private final JobRepository jobs;
    private final JobService jobService;
    private final PasswordEncoder enc;

    public CompanyService(CompanyRepository c, UserRepository u, JobRepository j, JobService js, PasswordEncoder e) {
        companies = c; users = u; jobs = j; jobService = js; enc = e;
    }

    @Transactional
    public Company create(CompanyRequest r) {
        if (users.existsByEmail(r.email())) throw new ConflictException("Email already registered");
        String pwd = (r.password() == null || r.password().isBlank()) ? "company123" : r.password();
        if (pwd.length() < 6) throw new IllegalArgumentException("Password must be at least 6 characters");
        User u = new User();
        u.setEmail(r.email()); u.setPassword(enc.encode(pwd)); u.setRole(Role.COMPANY);
        users.save(u);
        Company c = new Company();
        c.setUser(u); c.setName(r.name()); c.setEmail(r.email()); c.setLocation(r.location()); c.setIndustry(r.industry());
        return companies.save(c);
    }
    public List<Company> findAll() { return companies.findAll(); }
    public Company findById(Long id) {
        return companies.findById(id).orElseThrow(() -> new ResourceNotFoundException("Company not found"));
    }

    @Transactional
    public void delete(Long id) {
        Company c = findById(id);
        for (Job j : jobs.findByCompanyId(id)) jobService.delete(j.getId());
        companies.delete(c);
        users.delete(c.getUser());
    }
}

package com.jobportal.controller;

import com.jobportal.dto.AuthResponse;
import com.jobportal.dto.CandidateRequest;
import com.jobportal.dto.LoginRequest;
import com.jobportal.entity.Candidate;
import com.jobportal.entity.Company;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.repository.CandidateRepository;
import com.jobportal.repository.CompanyRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.CandidateService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final CandidateRepository candidates;
    private final CompanyRepository companies;
    private final CandidateService candidateService;
    private final PasswordEncoder enc;

    public AuthController(UserRepository u, CandidateRepository c, CompanyRepository co, CandidateService cs, PasswordEncoder e) {
        users = u; candidates = c; companies = co; candidateService = cs; enc = e;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest r) {
        User u = users.findByEmail(r.email())
            .filter(x -> enc.matches(r.password(), x.getPassword()))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        Long profileId = null; String name = "Admin";
        if (u.getRole() == Role.CANDIDATE) {
            Candidate c = candidates.findByUserId(u.getId()).orElseThrow();
            profileId = c.getId(); name = c.getName();
        } else if (u.getRole() == Role.COMPANY) {
            Company c = companies.findByUserId(u.getId()).orElseThrow();
            profileId = c.getId(); name = c.getName();
        }
        return new AuthResponse(u.getId(), u.getRole().name(), profileId, name, u.getEmail());
    }

    @PostMapping("/register") @ResponseStatus(HttpStatus.CREATED)
    public Candidate register(@Valid @RequestBody CandidateRequest r) { return candidateService.register(r); }
}

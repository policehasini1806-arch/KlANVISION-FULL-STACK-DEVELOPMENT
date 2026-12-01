package com.jobportal.controller;

import com.jobportal.dto.JobRequest;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobStatus;
import com.jobportal.service.JobService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController @RequestMapping("/api/jobs")
public class JobController {
    private final JobService service;
    public JobController(JobService s) { service = s; }

    @GetMapping public List<Job> all() { return service.findAll(); }

    @GetMapping("/search")
    public List<Job> search(@RequestParam(required = false) String title, @RequestParam(required = false) String skill,
                            @RequestParam(required = false) String company, @RequestParam(required = false) String location) {
        return service.search(title, skill, company, location);
    }

    @GetMapping("/{id}") public Job one(@PathVariable Long id) { return service.findById(id); }
    @GetMapping("/company/{companyId}") public List<Job> forCompany(@PathVariable Long companyId) { return service.forCompany(companyId); }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Job create(@Valid @RequestBody JobRequest r) { return service.create(r); }
    @PutMapping("/{id}") public Job update(@PathVariable Long id, @Valid @RequestBody JobRequest r) { return service.update(id, r); }
    @PutMapping("/{id}/status") public Job status(@PathVariable Long id, @RequestParam JobStatus status) { return service.setStatus(id, status); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}

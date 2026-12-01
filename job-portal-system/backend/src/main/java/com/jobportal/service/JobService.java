package com.jobportal.service;

import com.jobportal.dto.JobRequest;
import com.jobportal.entity.Company;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.JobStatus;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.CompanyRepository;
import com.jobportal.repository.JobRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class JobService {
    private final JobRepository jobs;
    private final CompanyRepository companies;
    private final ApplicationRepository applications;
    private final FileStorageService storage;

    public JobService(JobRepository j, CompanyRepository c, ApplicationRepository a, FileStorageService s) {
        jobs = j; companies = c; applications = a; storage = s;
    }

    @Transactional
    public Job create(JobRequest r) {
        if (r.companyId() == null) throw new IllegalArgumentException("Company is required");
        Company c = companies.findById(r.companyId()).orElseThrow(() -> new ResourceNotFoundException("Company not found"));
        Job j = new Job();
        j.setCompany(c);
        apply(j, r);
        j.setStatus(JobStatus.OPEN);
        return jobs.save(j);
    }

    @Transactional
    public Job update(Long id, JobRequest r) {
        Job j = findById(id);
        apply(j, r);
        return jobs.save(j);
    }

    private void apply(Job j, JobRequest r) {
        j.setTitle(r.title().trim()); j.setDescription(r.description().trim());
        j.setRequiredSkills(r.requiredSkills().trim()); j.setSalary(r.salary()); j.setLocation(r.location().trim());
    }

    @Transactional
    public Job setStatus(Long id, JobStatus status) {
        Job j = findById(id);
        j.setStatus(status);
        return jobs.save(j);
    }

    @Transactional
    public void delete(Long id) {
        Job j = findById(id);
        List<JobApplication> apps = applications.findByJobId(id);
        apps.forEach(a -> storage.delete(a.getResumePath()));
        applications.deleteAll(apps);
        jobs.delete(j);
    }

    public Job findById(Long id) {
        return jobs.findById(id).orElseThrow(() -> new ResourceNotFoundException("Job not found"));
    }
    public List<Job> findAll() { return jobs.findAllByOrderByIdDesc(); }
    public List<Job> forCompany(Long companyId) { return jobs.findByCompanyIdOrderByIdDesc(companyId); }

    /** Searches OPEN jobs; every filter is optional. */
    public List<Job> search(String title, String skill, String company, String location) {
        return jobs.search(JobStatus.OPEN, n(title), n(skill), n(company), n(location));
    }
    private String n(String s) { return s == null ? "" : s.trim(); }
}

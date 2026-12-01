package com.jobportal.service;

import com.jobportal.entity.ApplicationStatus;
import com.jobportal.entity.Candidate;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.JobStatus;
import com.jobportal.exception.ConflictException;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.repository.ApplicationRepository;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@Service
public class ApplicationService {
    private final ApplicationRepository repo;
    private final JobService jobService;
    private final CandidateService candidateService;
    private final FileStorageService storage;

    public ApplicationService(ApplicationRepository r, JobService j, CandidateService c, FileStorageService s) {
        repo = r; jobService = j; candidateService = c; storage = s;
    }

    @Transactional
    public JobApplication apply(Long jobId, Long candidateId, String coverNote, MultipartFile resume) {
        Job job = jobService.findById(jobId);
        if (job.getStatus() != JobStatus.OPEN) throw new IllegalArgumentException("This job is closed for applications");
        Candidate candidate = candidateService.findById(candidateId);
        if (repo.existsByJobIdAndCandidateId(jobId, candidateId))
            throw new ConflictException("You have already applied for this job");
        if (coverNote != null && coverNote.length() > 1000) throw new IllegalArgumentException("Cover note is too long (max 1000 characters)");

        String path = storage.saveResume(resume); // file goes to disk, path goes to DB
        JobApplication a = new JobApplication();
        a.setJob(job); a.setCandidate(candidate);
        a.setResumePath(path); a.setResumeOriginalName(resume.getOriginalFilename());
        a.setCoverNote(coverNote); a.setStatus(ApplicationStatus.APPLIED);
        try {
            return repo.save(a);
        } catch (RuntimeException e) {
            storage.delete(path);
            throw e;
        }
    }

    public JobApplication find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Application not found"));
    }
    public List<JobApplication> forCandidate(Long id) { return repo.findByCandidateIdOrderByIdDesc(id); }
    public List<JobApplication> forCompany(Long id) { return repo.findByJobCompanyIdOrderByIdDesc(id); }
    public List<JobApplication> forJob(Long id) { return repo.findByJobIdOrderByIdDesc(id); }

    @Transactional
    public JobApplication updateStatus(Long id, ApplicationStatus status) {
        JobApplication a = find(id);
        a.setStatus(status);
        return repo.save(a);
    }

    public Resource loadResume(JobApplication a) { return storage.load(a.getResumePath()); }
}

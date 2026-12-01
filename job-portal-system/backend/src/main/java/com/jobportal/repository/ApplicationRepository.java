package com.jobportal.repository;

import com.jobportal.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<JobApplication, Long> {
    boolean existsByJobIdAndCandidateId(Long jobId, Long candidateId);
    List<JobApplication> findByCandidateIdOrderByIdDesc(Long candidateId);
    List<JobApplication> findByJobCompanyIdOrderByIdDesc(Long companyId);
    List<JobApplication> findByJobIdOrderByIdDesc(Long jobId);
    List<JobApplication> findByJobId(Long jobId);
    List<JobApplication> findByCandidateId(Long candidateId);
}

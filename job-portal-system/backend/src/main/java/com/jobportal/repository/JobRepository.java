package com.jobportal.repository;

import com.jobportal.entity.Job;
import com.jobportal.entity.JobStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findAllByOrderByIdDesc();
    List<Job> findByCompanyIdOrderByIdDesc(Long companyId);
    List<Job> findByCompanyId(Long companyId);

    @Query("SELECT j FROM Job j WHERE j.status = :status " +
           "AND LOWER(j.title) LIKE LOWER(CONCAT('%', :title, '%')) " +
           "AND LOWER(j.requiredSkills) LIKE LOWER(CONCAT('%', :skill, '%')) " +
           "AND LOWER(j.company.name) LIKE LOWER(CONCAT('%', :company, '%')) " +
           "AND LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%')) " +
           "ORDER BY j.id DESC")
    List<Job> search(@Param("status") JobStatus status, @Param("title") String title, @Param("skill") String skill,
                     @Param("company") String company, @Param("location") String location);
}

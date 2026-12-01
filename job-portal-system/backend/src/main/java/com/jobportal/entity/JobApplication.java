package com.jobportal.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

/** One candidate can apply to a given job only once (DB-level unique constraint + service check). */
@Entity
@Table(name = "job_applications", uniqueConstraints = @UniqueConstraint(columnNames = {"job_id", "candidate_id"}))
@Getter @Setter @NoArgsConstructor
public class JobApplication {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false, fetch = FetchType.EAGER) @JoinColumn(name = "job_id")
    private Job job;
    @ManyToOne(optional = false, fetch = FetchType.EAGER) @JoinColumn(name = "candidate_id")
    private Candidate candidate;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private ApplicationStatus status = ApplicationStatus.APPLIED;
    @Column(nullable = false) private String resumePath;          // e.g. resumes/<uuid>.pdf
    @Column(nullable = false) private String resumeOriginalName;
    @Column(length = 1000) private String coverNote;
    private LocalDate appliedDate = LocalDate.now();
}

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
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Entity @Table(name = "jobs")
@Getter @Setter @NoArgsConstructor
public class Job {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false, fetch = FetchType.EAGER) @JoinColumn(name = "company_id")
    private Company company;
    @Column(nullable = false) private String title;
    @Column(nullable = false, length = 4000) private String description;
    @Column(nullable = false, length = 500) private String requiredSkills;
    private Long salary; // per year
    @Column(nullable = false) private String location;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private JobStatus status = JobStatus.OPEN;
    private LocalDate postedDate = LocalDate.now();
}

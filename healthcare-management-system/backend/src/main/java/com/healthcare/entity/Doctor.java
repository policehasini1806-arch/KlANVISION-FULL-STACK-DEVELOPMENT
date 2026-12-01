package com.healthcare.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "doctors")
@Getter @Setter @NoArgsConstructor
public class Doctor {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @JsonIgnore @OneToOne(optional = false) @JoinColumn(name = "user_id")
    private User user;
    @Column(nullable = false) private String name;
    @Column(nullable = false) private String specialization;
    private Integer experience;
    @Column(nullable = false) private String contact;
    @Column(nullable = false, unique = true) private String email;
}

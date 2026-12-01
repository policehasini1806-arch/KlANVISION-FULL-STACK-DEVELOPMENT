package com.healthcare.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity @Table(name = "appointments")
@Getter @Setter @NoArgsConstructor
public class Appointment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false, fetch = FetchType.EAGER) @JoinColumn(name = "patient_id")
    private Patient patient;
    @ManyToOne(optional = false, fetch = FetchType.EAGER) @JoinColumn(name = "doctor_id")
    private Doctor doctor;
    @Column(nullable = false) private LocalDate appointmentDate;
    @Column(nullable = false, length = 5) private String timeSlot; // HH:mm
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private AppointmentStatus status = AppointmentStatus.SCHEDULED;
    private String reason;
}

package com.healthcare.service;

import com.healthcare.dto.*;
import com.healthcare.entity.*;
import com.healthcare.exception.*;
import com.healthcare.repository.AppointmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentService {
    private final AppointmentRepository repo;
    private final PatientService patientService;
    private final DoctorService doctorService;

    public AppointmentService(AppointmentRepository r, PatientService p, DoctorService d) {
        repo = r; patientService = p; doctorService = d;
    }

    @Transactional
    public Appointment book(AppointmentRequest r) {
        Patient p = patientService.findById(r.patientId());
        Doctor d = doctorService.findById(r.doctorId());
        // Double-booking check: same doctor + date + time slot
        if (repo.slotTaken(d.getId(), r.appointmentDate(), r.timeSlot(), null))
            throw new ConflictException("Doctor already has an appointment at this time slot");
        Appointment a = new Appointment();
        a.setPatient(p); a.setDoctor(d);
        a.setAppointmentDate(r.appointmentDate()); a.setTimeSlot(r.timeSlot());
        a.setReason(r.reason()); a.setStatus(AppointmentStatus.SCHEDULED);
        return repo.save(a);
    }

    public Appointment find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
    }
    public List<Appointment> all() { return repo.findAllByOrderByAppointmentDateDescTimeSlotDesc(); }
    public List<Appointment> forPatient(Long id) { return repo.findByPatientIdOrderByAppointmentDateDescTimeSlotDesc(id); }
    public List<Appointment> forDoctor(Long id) { return repo.findByDoctorIdOrderByAppointmentDateDescTimeSlotDesc(id); }
    public List<String> bookedSlots(Long doctorId, LocalDate date) { return repo.bookedSlots(doctorId, date); }

    @Transactional
    public Appointment cancel(Long id) {
        Appointment a = find(id);
        if (a.getStatus() == AppointmentStatus.COMPLETED) throw new IllegalArgumentException("Completed appointments cannot be cancelled");
        a.setStatus(AppointmentStatus.CANCELLED);
        return repo.save(a);
    }

    @Transactional
    public Appointment updateStatus(Long id, AppointmentStatus status) {
        Appointment a = find(id);
        if (a.getStatus() == AppointmentStatus.CANCELLED || a.getStatus() == AppointmentStatus.COMPLETED)
            throw new IllegalArgumentException("Appointment is already " + a.getStatus());
        if (status == AppointmentStatus.RESCHEDULED) throw new IllegalArgumentException("Use the reschedule endpoint");
        a.setStatus(status);
        return repo.save(a);
    }

    @Transactional
    public Appointment reschedule(Long id, RescheduleRequest r) {
        Appointment a = find(id);
        if (a.getStatus() == AppointmentStatus.CANCELLED || a.getStatus() == AppointmentStatus.COMPLETED)
            throw new IllegalArgumentException("Only active appointments can be rescheduled");
        if (repo.slotTaken(a.getDoctor().getId(), r.appointmentDate(), r.timeSlot(), a.getId()))
            throw new ConflictException("Doctor already has an appointment at this time slot");
        a.setAppointmentDate(r.appointmentDate()); a.setTimeSlot(r.timeSlot());
        a.setStatus(AppointmentStatus.RESCHEDULED);
        return repo.save(a);
    }
}

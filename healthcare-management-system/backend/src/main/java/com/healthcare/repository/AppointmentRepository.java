package com.healthcare.repository;

import com.healthcare.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientIdOrderByAppointmentDateDescTimeSlotDesc(Long patientId);
    List<Appointment> findByDoctorIdOrderByAppointmentDateDescTimeSlotDesc(Long doctorId);
    List<Appointment> findAllByOrderByAppointmentDateDescTimeSlotDesc();
    boolean existsByDoctorId(Long doctorId);

    /** Slot is "taken" if an active (Scheduled/Rescheduled) appointment exists. */
    @Query("SELECT COUNT(a) > 0 FROM Appointment a WHERE a.doctor.id = :doctorId AND a.appointmentDate = :date " +
           "AND a.timeSlot = :slot AND a.status IN (com.healthcare.entity.AppointmentStatus.SCHEDULED, com.healthcare.entity.AppointmentStatus.RESCHEDULED) " +
           "AND (:excludeId IS NULL OR a.id <> :excludeId)")
    boolean slotTaken(@Param("doctorId") Long doctorId, @Param("date") LocalDate date,
                      @Param("slot") String slot, @Param("excludeId") Long excludeId);

    @Query("SELECT a.timeSlot FROM Appointment a WHERE a.doctor.id = :doctorId AND a.appointmentDate = :date " +
           "AND a.status IN (com.healthcare.entity.AppointmentStatus.SCHEDULED, com.healthcare.entity.AppointmentStatus.RESCHEDULED)")
    List<String> bookedSlots(@Param("doctorId") Long doctorId, @Param("date") LocalDate date);
}

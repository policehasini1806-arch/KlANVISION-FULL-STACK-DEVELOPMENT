package com.healthcare.dto;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
public record AppointmentRequest(
    @NotNull Long patientId,
    @NotNull Long doctorId,
    @NotNull @FutureOrPresent(message = "Date cannot be in the past") LocalDate appointmentDate,
    @Pattern(regexp = "^([01]\\d|2[0-3]):[0-5]\\d$", message = "Time slot must be HH:mm") String timeSlot,
    String reason) {}

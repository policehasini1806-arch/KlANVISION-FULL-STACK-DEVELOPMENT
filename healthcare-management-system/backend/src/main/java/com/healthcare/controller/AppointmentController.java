package com.healthcare.controller;

import com.healthcare.dto.*;
import com.healthcare.entity.*;
import com.healthcare.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController @RequestMapping("/api/appointments")
public class AppointmentController {
    private final AppointmentService service;
    public AppointmentController(AppointmentService s) { service = s; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Appointment book(@Valid @RequestBody AppointmentRequest r) { return service.book(r); }

    @GetMapping public List<Appointment> all() { return service.all(); }
    @GetMapping("/patient/{id}") public List<Appointment> forPatient(@PathVariable Long id) { return service.forPatient(id); }
    @GetMapping("/doctor/{id}") public List<Appointment> forDoctor(@PathVariable Long id) { return service.forDoctor(id); }

    @GetMapping("/booked")
    public List<String> booked(@RequestParam Long doctorId,
                               @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return service.bookedSlots(doctorId, date);
    }

    @PutMapping("/{id}/cancel") public Appointment cancel(@PathVariable Long id) { return service.cancel(id); }
    @PutMapping("/{id}/status")
    public Appointment status(@PathVariable Long id, @RequestParam AppointmentStatus status) { return service.updateStatus(id, status); }
    @PutMapping("/{id}/reschedule")
    public Appointment reschedule(@PathVariable Long id, @Valid @RequestBody RescheduleRequest r) { return service.reschedule(id, r); }
}

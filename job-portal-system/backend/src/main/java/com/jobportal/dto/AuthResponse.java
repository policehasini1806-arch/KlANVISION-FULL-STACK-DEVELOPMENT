package com.jobportal.dto;
public record AuthResponse(Long userId, String role, Long profileId, String name, String email) {}

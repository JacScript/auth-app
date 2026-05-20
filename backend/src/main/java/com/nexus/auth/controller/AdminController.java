package com.nexus.auth.controller;

import com.nexus.auth.dto.response.AuthResponse;
import com.nexus.auth.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> dashboard() {
        long totalUsers = userRepository.count();
        return ResponseEntity.ok(Map.of(
                "totalUsers", totalUsers,
                "activeSessions", 128,
                "apiRequests", 94200,
                "errorRate", 0.4
        ));
    }

    @GetMapping("/users")
    public ResponseEntity<List<AuthResponse.UserInfo>> listUsers() {
        List<AuthResponse.UserInfo> users = userRepository.findAll().stream()
                .map(u -> new AuthResponse.UserInfo(
                        u.getId(), u.getEmail(),
                        u.getFirstName(), u.getLastName(), u.getRole()))
                .toList();
        return ResponseEntity.ok(users);
    }
}

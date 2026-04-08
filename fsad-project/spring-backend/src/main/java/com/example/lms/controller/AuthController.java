package com.example.lms.controller;

import com.example.lms.dto.LoginRequest;
import com.example.lms.dto.RegisterRequest;
import com.example.lms.model.Student;
import com.example.lms.repository.StudentRepository;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final StudentRepository studentRepository;

    public AuthController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email and password required"));
        }

        Optional<Student> studentOpt = studentRepository.findByEmail(request.getEmail());
        if (studentOpt.isEmpty() || !studentOpt.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid credentials"));
        }

        Student student = studentOpt.get();
        Map<String, Object> user = new LinkedHashMap<>();
        user.put("id", student.getId());
        user.put("name", student.getName());
        user.put("email", student.getEmail());

        return ResponseEntity.ok(Map.of("success", true, "user", user));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (request.getName() == null || request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Name, email, and password required"));
        }

        if (studentRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "Email already registered"));
        }

        Student student = new Student();
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setPassword(request.getPassword());
        student = studentRepository.save(student);

        Map<String, Object> user = new LinkedHashMap<>();
        user.put("id", student.getId());
        user.put("name", student.getName());
        user.put("email", student.getEmail());

        return ResponseEntity.ok(Map.of("success", true, "user", user));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        return ResponseEntity.ok(Map.of("success", true, "message", "Logged out successfully"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        Optional<Student> firstStudent = studentRepository.findAll().stream().findFirst();
        if (firstStudent.isEmpty()) {
            return ResponseEntity.ok(Map.of("id", 1, "name", "Sanjay", "email", "sanjay@example.com"));
        }

        Student student = firstStudent.get();
        return ResponseEntity.ok(Map.of("id", student.getId(), "name", student.getName(), "email", student.getEmail()));
    }
}

package com.example.lms.controller;

import com.example.lms.dto.EnrollRequest;
import com.example.lms.dto.ProgressRequest;
import com.example.lms.model.Course;
import com.example.lms.model.Enrollment;
import com.example.lms.model.Student;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.EnrollmentRepository;
import com.example.lms.repository.StudentRepository;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;

    public DashboardController(
            StudentRepository studentRepository,
            CourseRepository courseRepository,
            EnrollmentRepository enrollmentRepository
    ) {
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    @GetMapping("/data")
    public ResponseEntity<?> getDashboardData() {
        Student student = studentRepository.findAll().stream().findFirst().orElseGet(() -> {
            Student fallback = new Student();
            fallback.setId(1);
            fallback.setName("Sanjay");
            fallback.setEmail("sanjay@example.com");
            return fallback;
        });

        Map<String, Object> studentData = new LinkedHashMap<>();
        studentData.put("id", student.getId());
        studentData.put("name", student.getName());
        studentData.put("email", student.getEmail());

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("completed", enrollmentRepository.countByProgress(100));
        stats.put("inProgress", enrollmentRepository.countByProgressLessThan(100));
        stats.put("totalHours", enrollmentRepository.getTotalHours());

        // Build recent activity
        List<String> recentActivity = new ArrayList<>();
        List<Enrollment> enrollments = enrollmentRepository.findByStudent_Id(student.getId());
        for (Enrollment enrollment : enrollments) {
            String activity;
            if (enrollment.getProgress() == 100) {
                activity = "Completed " + enrollment.getCourse().getTitle();
            } else if (enrollment.getProgress() > 0) {
                activity = "Enrolled in " + enrollment.getCourse().getTitle();
            } else {
                activity = "Started " + enrollment.getCourse().getTitle();
            }
            recentActivity.add(activity);
        }

        return ResponseEntity.ok(Map.of("student", studentData, "stats", stats, "recentActivity", recentActivity));
    }

    @GetMapping("/courses")
    public ResponseEntity<?> getCourses() {
        Integer studentId = studentRepository.findAll().stream().findFirst().map(Student::getId).orElse(1);
        List<Enrollment> enrollments = enrollmentRepository.findByStudent_Id(studentId);
        Map<Integer, Integer> progressByCourse = new LinkedHashMap<>();
        for (Enrollment enrollment : enrollments) {
            progressByCourse.put(enrollment.getCourse().getId(), enrollment.getProgress());
        }

        List<Map<String, Object>> response = new ArrayList<>();
        for (Course course : courseRepository.findAll()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", course.getId());
            item.put("title", course.getTitle());
            item.put("description", course.getDescription() != null ? course.getDescription() : "Course details available");
            item.put("nextLesson", course.getNextLesson() != null ? course.getNextLesson() : "Getting Started");
            item.put("level", "Intermediate");
            item.put("students", 1000);
            item.put("rating", 4.8);
            item.put("duration", "8 weeks");
            item.put("lessons", 24);
            item.put("price", "Free");
            item.put("progress", progressByCourse.getOrDefault(course.getId(), 0));
            response.add(item);
        }

        return ResponseEntity.ok(response);
    }

    @PutMapping("/courses/{id}/progress")
    public ResponseEntity<?> updateProgress(@PathVariable Integer id, @RequestBody ProgressRequest request) {
        if (request.getProgress() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Progress value required"));
        }

        Integer studentId = studentRepository.findAll().stream().findFirst().map(Student::getId).orElse(1);
        Optional<Enrollment> enrollmentOpt = enrollmentRepository.findByStudent_IdAndCourse_Id(studentId, id);
        if (enrollmentOpt.isPresent()) {
            Enrollment enrollment = enrollmentOpt.get();
            enrollment.setProgress(request.getProgress());
            enrollmentRepository.save(enrollment);
        }

        return ResponseEntity.ok(Map.of("success", true, "message", "Progress updated"));
    }

    @PostMapping("/courses/enroll")
    public ResponseEntity<?> enrollCourse(@RequestBody EnrollRequest request) {
        if (request.getCourseId() == null || request.getStudentId() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Course and student ID required"));
        }

        Optional<Enrollment> existing = enrollmentRepository.findByStudent_IdAndCourse_Id(request.getStudentId(), request.getCourseId());
        if (existing.isPresent()) {
            return ResponseEntity.ok(Map.of("success", true, "message", "Already enrolled"));
        }

        Optional<Student> studentOpt = studentRepository.findById(request.getStudentId());
        Optional<Course> courseOpt = courseRepository.findById(request.getCourseId());
        if (studentOpt.isEmpty() || courseOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid student or course ID"));
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(studentOpt.get());
        enrollment.setCourse(courseOpt.get());
        enrollment.setProgress(5);
        enrollment.setHours(0);
        enrollmentRepository.save(enrollment);

        return ResponseEntity.ok(Map.of("success", true, "message", "Enrolled successfully"));
    }
}

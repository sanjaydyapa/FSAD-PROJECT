package com.example.lms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.lms.model.Enrollment;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Integer> {
    long countByProgress(Integer progress);

    long countByProgressLessThan(Integer progress);

    Optional<Enrollment> findByStudent_IdAndCourse_Id(Integer studentId, Integer courseId);

    List<Enrollment> findByStudent_Id(Integer studentId);

    @Query("select coalesce(sum(e.hours), 0) from Enrollment e")
    Integer getTotalHours();
}

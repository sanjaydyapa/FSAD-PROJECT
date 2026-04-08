package com.example.lms.config;

import com.example.lms.model.Course;
import com.example.lms.model.Enrollment;
import com.example.lms.model.Student;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.EnrollmentRepository;
import com.example.lms.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(StudentRepository studentRepository, CourseRepository courseRepository, EnrollmentRepository enrollmentRepository) {
        return args -> {
            if (studentRepository.count() > 0 || courseRepository.count() > 0) {
                return;
            }

            Student sanjay = new Student();
            sanjay.setName("Sanjay");
            sanjay.setEmail("sanjay@example.com");
            sanjay.setPassword("password123");
            sanjay = studentRepository.save(sanjay);

            Course c1 = new Course();
            c1.setTitle("Full Stack Web Development");
            c1.setDescription("Learn modern web development with React, Node.js, and databases");
            c1.setNextLesson("React Hooks");
            c1 = courseRepository.save(c1);

            Course c2 = new Course();
            c2.setTitle("Database Management Systems");
            c2.setDescription("Master database design and SQL");
            c2.setNextLesson("Normalization");
            c2 = courseRepository.save(c2);

            Course c3 = new Course();
            c3.setTitle("Java Spring Boot Security");
            c3.setDescription("Secure your Spring Boot applications");
            c3.setNextLesson("JWT Basics");
            c3 = courseRepository.save(c3);

            Course c4 = new Course();
            c4.setTitle("Python for Data Science");
            c4.setDescription("Learn Python, NumPy, Pandas, and machine learning fundamentals");
            c4.setNextLesson("Data Structures");
            c4 = courseRepository.save(c4);

            Course c5 = new Course();
            c5.setTitle("Cloud Computing with AWS");
            c5.setDescription("Deploy and manage applications on AWS cloud platform");
            c5.setNextLesson("EC2 Basics");
            c5 = courseRepository.save(c5);

            Course c6 = new Course();
            c6.setTitle("Mobile App Development with React Native");
            c6.setDescription("Build cross-platform mobile apps using React Native");
            c6.setNextLesson("Setup Environment");
            c6 = courseRepository.save(c6);

            Course c7 = new Course();
            c7.setTitle("JavaScript Advanced Concepts");
            c7.setDescription("Master closures, promises, async/await, and ES6+ features");
            c7.setNextLesson("Closures & Scope");
            c7 = courseRepository.save(c7);

            Course c8 = new Course();
            c8.setTitle("Web Design Fundamentals");
            c8.setDescription("Learn HTML, CSS, responsive design principles and UX best practices");
            c8.setNextLesson("HTML Basics");
            c8 = courseRepository.save(c8);

            Course c9 = new Course();
            c9.setTitle("DevOps and CI/CD");
            c9.setDescription("Master Docker, Kubernetes, and continuous integration workflows");
            c9.setNextLesson("Docker Intro");
            c9 = courseRepository.save(c9);

            Course c10 = new Course();
            c10.setTitle("Machine Learning Fundamentals");
            c10.setDescription("Introduction to ML algorithms, model training, and deployment");
            c10.setNextLesson("Linear Regression");
            c10 = courseRepository.save(c10);

            Enrollment e1 = new Enrollment();
            e1.setStudent(sanjay);
            e1.setCourse(c1);
            e1.setProgress(100);
            e1.setHours(48);
            enrollmentRepository.save(e1);

            Enrollment e2 = new Enrollment();
            e2.setStudent(sanjay);
            e2.setCourse(c2);
            e2.setProgress(40);
            e2.setHours(15);
            enrollmentRepository.save(e2);

            Enrollment e3 = new Enrollment();
            e3.setStudent(sanjay);
            e3.setCourse(c3);
            e3.setProgress(10);
            e3.setHours(5);
            enrollmentRepository.save(e3);
        };
    }
}

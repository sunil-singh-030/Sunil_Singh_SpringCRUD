package com.student.service;

import com.student.model.Student;
import com.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

// Service layer for business logic
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // Add a new student
    public String addStudent(Student student) {
        int result = studentRepository.addStudent(student);
        if (result > 0) {
            return "Student added successfully";
        }
        return "Failed to add student";
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.getAllStudents();
    }

    // Get student by id
    public Student getStudentById(Integer id) {
        return studentRepository.getStudentById(id);
    }

    // Update student
    public String updateStudent(Student student) {
        int result = studentRepository.updateStudent(student);
        if (result > 0) {
            return "Student updated successfully";
        }
        return "Student not found or update failed";
    }

    // Delete student
    public String deleteStudent(Integer id) {
        int result = studentRepository.deleteStudent(id);
        if (result > 0) {
            return "Student deleted successfully";
        }
        return "Student not found or delete failed";
    }
}

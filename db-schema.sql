-- PostgreSQL Database Setup for Student CRUD Application

-- Create database (run this first if the database doesn't exist)
CREATE DATABASE student_db;

-- Connect to the student_db database
-- \c student_db

-- Create students table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL
);

-- Sample data (optional, for testing)
INSERT INTO students (name, email, course) VALUES
('John Doe', 'john@example.com', 'Computer Science'),
('Jane Smith', 'jane@example.com', 'Information Technology'),
('Mike Johnson', 'mike@example.com', 'Data Science');

-- Verify the table
SELECT * FROM students;

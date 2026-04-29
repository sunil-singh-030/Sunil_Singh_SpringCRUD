# Student CRUD Application

A simple Spring Boot application demonstrating basic CRUD operations on a Student table using JDBC and PostgreSQL.

## Project Structure

```
student-crud-app/
├── pom.xml
├── .gitignore
├── db-schema.sql
├── README.md
└── src/main/
    ├── java/com/student/
    │   ├── StudentApplication.java
    │   ├── controller/
    │   │   └── StudentController.java
    │   ├── service/
    │   │   └── StudentService.java
    │   ├── repository/
    │   │   └── StudentRepository.java
    │   └── model/
    │       └── Student.java
    └── resources/
        └── application.properties
```

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+
- Postman or curl (for testing API)

## Setup Instructions

### 1. Database Setup

Open PostgreSQL and run the SQL commands from `db-schema.sql`:

```sql
CREATE DATABASE student_db;

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL
);
```

### 2. Database Configuration

Update `src/main/resources/application.properties` with your PostgreSQL credentials:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/student_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## API Endpoints

### 1. Create a Student
```
POST /students
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "course": "Computer Science"
}
```

### 2. Get All Students
```
GET /students
```

### 3. Get Student by ID
```
GET /students/1
```

### 4. Update a Student
```
PUT /students/1
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "course": "Data Science"
}
```

### 5. Delete a Student
```
DELETE /students/1
```

## Technology Stack

- **Framework**: Spring Boot 3.1.5
- **Database**: PostgreSQL
- **Data Access**: JDBC (JdbcTemplate)
- **Build Tool**: Maven
- **Java Version**: 17

## Key Features

- Simple layered architecture (Controller → Service → Repository)
- JDBC-based data access (no ORM)
- RESTful API endpoints
- PostgreSQL database integration
- Basic error handling

## Notes

- No authentication or security implemented
- No validation frameworks used
- No DTOs (Data Transfer Objects)
- Direct mapping between database and API
- Keep code simple and beginner-friendly

# 🎓 Premium Student Management System

A high-performance, modern Student CRUD Application built with **Spring Boot 3**, **JDBC (JdbcTemplate)**, and a stunning **Glassmorphism** frontend.


## ✨ Features

- **Modern Glassmorphism UI**: Beautiful, semi-transparent design with smooth transitions.
- **Responsive Dashboard**: Live student counts and course stats.
- **Full CRUD Operations**: Create, Read, Update, and Delete student records.
- **Layered Architecture**: Clean separation of concerns (Controller → Service → Repository).
- **Fast Performance**: Uses `JdbcTemplate` for direct database access without the overhead of heavy ORMs.
- **Toast Notifications**: Interactive feedback for every action.

## 🛠️ Technology Stack

- **Backend**: Java 17, Spring Boot 3.1.5, Spring JDBC
- **Database**: H2 (In-Memory) for zero-configuration startup, PostgreSQL compatible.
- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism), Modern JavaScript (ES6+), Font Awesome 6.

## 🚀 Getting Started

### Prerequisites

- **Java 17** or higher
- **Maven 3.6+**

### Quick Start (H2 In-Memory)

By default, the application is configured to run with H2. No database installation is required!

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd web_mid_term
   ```

2. **Build the project**:
   ```bash
   mvn clean install
   ```

3. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```

4. **Access the portal**:
   Open [http://localhost:8080](http://localhost:8080) in your browser.

---

### Switching to PostgreSQL

If you prefer to use PostgreSQL:

1. Update `src/main/resources/application.properties`:
   ```properties
   # Comment out H2 and uncomment/add PostgreSQL config:
   spring.datasource.url=jdbc:postgresql://localhost:5432/student_db
   spring.datasource.username=postgres
   spring.datasource.password=your_password
   ```

2. Run the provided `db-schema.sql` script in your PostgreSQL instance.

## 📂 Project Structure

```
src/main/
├── java/com/student/
│   ├── StudentApplication.java (Entry Point)
│   ├── controller/ (REST Endpoints)
│   ├── service/ (Business Logic)
│   ├── repository/ (Data Access)
│   └── model/ (Data Entities)
└── resources/
    ├── static/ (Premium Frontend Assets)
    ├── application.properties (Configuration)
    └── schema.sql (H2 Init Script)
```

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/{id}` | Get student by ID |
| POST | `/students` | Enroll a new student |
| PUT | `/students/{id}` | Update student records |
| DELETE | `/students/{id}` | Delete a student record |

---

Developed with ❤️ for Academic Excellence.

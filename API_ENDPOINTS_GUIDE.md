# ESTN Management System - PHP API Endpoints Guide

This document outlines the PHP API endpoints you need to create for the ESTN management system.

## Authentication Endpoints

### 1. POST /api/auth/login.php
**Purpose:** Authenticate users and create session

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "student",
    "program": "IDSD"
  },
  "token": "jwt_token_here"
}
```

**PHP Implementation Notes:**
- Use `password_verify()` to check password
- Create JWT token or session
- Return user data without password

### 2. POST /api/auth/signup.php
**Purpose:** Register new students and professors

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Smith",
  "role": "student",
  "program": "IDSD"
}
```

**PHP Implementation Notes:**
- Use `password_hash($password, PASSWORD_DEFAULT)` for password
- Validate email uniqueness
- Insert into users table

### 3. POST /api/auth/forgot-password.php
**Purpose:** Send password reset email

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

### 4. POST /api/auth/reset-password.php
**Purpose:** Reset password with token

## Student Endpoints

### 5. GET /api/student/schedule.php
**Purpose:** Get student's timetable
**Auth:** Required (student role)

### 6. GET /api/student/courses.php
**Purpose:** Get student's enrolled courses with professors

### 7. GET /api/student/grades.php
**Purpose:** Get all grades for the student

### 8. GET /api/student/absences.php
**Purpose:** Get student's absence record

### 9. GET /api/student/announcements.php
**Purpose:** Get announcements for student's program

## Professor Endpoints

### 10. GET /api/professor/schedule.php
**Purpose:** Get professor's teaching schedule

### 11. GET /api/professor/courses.php
**Purpose:** Get courses assigned to professor

### 12. GET /api/professor/students.php
**Purpose:** Get list of students in professor's courses

**Query Parameters:**
- `course_id`: Filter by specific course

### 13. POST /api/professor/grades.php
**Purpose:** Enter or update student grades

**Request Body:**
```json
{
  "student_id": 1,
  "course_id": 1,
  "exam_type": "DS",
  "grade": 15.5,
  "exam_date": "2024-12-15"
}
```

### 14. POST /api/professor/absences.php
**Purpose:** Mark student absences

**Request Body:**
```json
{
  "student_id": 1,
  "course_id": 1,
  "absence_date": "2024-12-10"
}
```

### 15. POST /api/professor/announce-absence.php
**Purpose:** Professor announces their own absence

**Request Body:**
```json
{
  "absence_date": "2024-12-15",
  "start_time": "10:00",
  "end_time": "12:00",
  "reason": "Medical appointment"
}
```

## Chef de Filière Endpoints

### 16. GET /api/chef/statistics.php
**Purpose:** Get program statistics (success rates, absences, etc.)

**Response Example:**
```json
{
  "total_students": 120,
  "success_rate": 87.5,
  "average_grade": 13.2,
  "total_absences": 45,
  "courses_count": 8
}
```

### 17. GET /api/chef/all-students.php
**Purpose:** Get all students in the program

### 18. GET /api/chef/all-professors.php
**Purpose:** Get all professors in the program

### 19. GET /api/chef/all-grades.php
**Purpose:** Get all grades for the program
**Query Parameters:**
- `course_id`: Filter by course (optional)
- `student_id`: Filter by student (optional)

### 20. PUT /api/chef/update-grade.php
**Purpose:** Update any grade in the program

**Request Body:**
```json
{
  "grade_id": 1,
  "new_grade": 16.0
}
```

### 21. POST /api/chef/announcement.php
**Purpose:** Create program announcement

## Director Endpoints

### 22. GET /api/director/global-statistics.php
**Purpose:** Get overall school statistics

**Response Example:**
```json
{
  "total_students": 1500,
  "total_professors": 96,
  "programs": 12,
  "classrooms": 50,
  "success_rate_by_program": [
    {"program": "IDSD", "rate": 85.2},
    {"program": "RT", "rate": 82.1}
  ]
}
```

### 23. GET /api/director/professor-overview.php
**Purpose:** Overview of all professors and teaching hours

### 24. GET /api/director/classroom-usage.php
**Purpose:** Classroom occupation statistics

### 25. GET /api/director/absence-report.php
**Purpose:** Absence statistics by program

## Common Endpoints

### 26. GET /api/announcements.php
**Purpose:** Get announcements based on user role
**Auth:** Required

### 27. GET /api/profile.php
**Purpose:** Get current user profile
**Auth:** Required

### 28. PUT /api/profile.php
**Purpose:** Update user profile
**Auth:** Required

## Security Notes

1. **Authentication:**
   - Use JWT tokens or PHP sessions
   - Validate tokens on every request
   - Check user role for authorization

2. **Password Security:**
   ```php
   // Hashing
   $hashed = password_hash($password, PASSWORD_DEFAULT);
   
   // Verification
   if (password_verify($input_password, $stored_hash)) {
       // Success
   }
   ```

3. **SQL Injection Prevention:**
   - Use prepared statements
   ```php
   $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
   $stmt->bind_param("s", $email);
   $stmt->execute();
   ```

4. **CORS Headers:**
   ```php
   header("Access-Control-Allow-Origin: *");
   header("Content-Type: application/json");
   header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
   header("Access-Control-Allow-Headers: Content-Type, Authorization");
   ```

## Example PHP File Structure

```
api/
├── auth/
│   ├── login.php
│   ├── signup.php
│   └── forgot-password.php
├── student/
│   ├── schedule.php
│   ├── courses.php
│   └── grades.php
├── professor/
│   ├── schedule.php
│   ├── grades.php
│   └── absences.php
├── chef/
│   ├── statistics.php
│   └── all-students.php
├── director/
│   └── global-statistics.php
├── common/
│   ├── db-config.php
│   └── auth-middleware.php
└── index.php
```

## Database Connection Example

```php
<?php
// db-config.php
$host = 'localhost';
$dbname = 'estn_management';
$username = 'your_username';
$password = 'your_password';

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>
```

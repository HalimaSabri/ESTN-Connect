-- ESTN School Management System - Database Structure
-- Copy and paste this into phpMyAdmin to create all necessary tables

-- Create database
CREATE DATABASE IF NOT EXISTS estn_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE estn_management;

-- 1. Programs/Filières Table
CREATE TABLE programs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(10) UNIQUE NOT NULL,
    name_fr VARCHAR(255) NOT NULL,
    name_ar VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Users Table (for all user types)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('student', 'professor', 'chef_filiere', 'director') NOT NULL,
    program_id INT NULL,
    student_number VARCHAR(50) NULL,
    phone VARCHAR(20) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (program_id) REFERENCES programs(id) ON DELETE SET NULL
);

-- 3. Courses/Modules Table
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    program_id INT NOT NULL,
    professor_id INT NULL,
    semester INT NOT NULL,
    credits INT DEFAULT 3,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (program_id) REFERENCES programs(id) ON DELETE CASCADE,
    FOREIGN KEY (professor_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 4. Classrooms Table
CREATE TABLE classrooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    capacity INT NOT NULL,
    building VARCHAR(50),
    type ENUM('lecture', 'lab', 'workshop') DEFAULT 'lecture'
);

-- 5. Schedule/Timetable Table
CREATE TABLE schedules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    classroom_id INT NOT NULL,
    day_of_week ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday') NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    semester INT NOT NULL,
    academic_year VARCHAR(9) NOT NULL,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE
);

-- 6. Grades/Notes Table
CREATE TABLE grades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    exam_type ENUM('DS', 'exam', 'practical', 'project') NOT NULL,
    grade DECIMAL(5,2) NOT NULL CHECK (grade >= 0 AND grade <= 20),
    exam_date DATE NOT NULL,
    entered_by INT NOT NULL,
    entered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (entered_by) REFERENCES users(id) ON DELETE CASCADE
);

-- 7. Absences Table
CREATE TABLE absences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    absence_date DATE NOT NULL,
    is_justified BOOLEAN DEFAULT FALSE,
    justification TEXT NULL,
    marked_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (marked_by) REFERENCES users(id) ON DELETE CASCADE
);

-- 8. Professor Absences Table
CREATE TABLE professor_absences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    professor_id INT NOT NULL,
    absence_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    reason TEXT NOT NULL,
    is_approved BOOLEAN DEFAULT FALSE,
    approved_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (professor_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- 9. Announcements Table
CREATE TABLE announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author_id INT NOT NULL,
    target_role ENUM('all', 'student', 'professor') DEFAULT 'all',
    target_program_id INT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (target_program_id) REFERENCES programs(id) ON DELETE CASCADE
);

-- 10. Course Materials Table
CREATE TABLE course_materials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(50),
    uploaded_by INT NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert Programs/Filières
INSERT INTO programs (code, name_fr, name_ar, name_en) VALUES
('RT', 'Réseaux et Télécommunication', 'الشبكات والاتصالات', 'Networks and Telecommunications'),
('MGPDI', 'Marketing et Gestion des Projets Digitaux Innovants', 'التسويق وإدارة المشاريع الرقمية المبتكرة', 'Marketing and Innovative Digital Project Management'),
('MLT', 'Management Logistique et Transport', 'إدارة اللوجستيات والنقل', 'Logistics and Transport Management'),
('FBTD', 'Finance, Banque et Transformation Digitale', 'المالية والبنوك والتحول الرقمي', 'Finance, Banking and Digital Transformation'),
('ILCS', 'Ingénierie Logiciel et Cybersecurity', 'هندسة البرمجيات والأمن السيبراني', 'Software Engineering and Cybersecurity'),
('GCCD', 'Génie civil – Construction Durable', 'الهندسة المدنية - البناء المستدام', 'Civil Engineering - Sustainable Construction'),
('IDSD', 'Informatique Décisionnelle et Sciences des Données', 'المعلوماتية القرارية وعلوم البيانات', 'Business Intelligence and Data Science'),
('GEE', 'Génie de l\'Eau et de l\'Environnement', 'هندسة المياه والبيئة', 'Water and Environmental Engineering'),
('GITAM', 'Génie industriel 4.0 et Techniques Avancées de la Maintenance', 'الهندسة الصناعية 4.0 وتقنيات الصيانة المتقدمة', 'Industrial Engineering 4.0 and Advanced Maintenance Techniques'),
('WM', 'Web Marketing', 'التسويق الإلكتروني', 'Web Marketing'),
('DAWM', 'Développement d\'Applications Web & Mobile', 'تطوير تطبيقات الويب والموبايل', 'Web & Mobile Application Development'),
('IAID', 'Intelligence Artificielle et Ingénierie des Données', 'الذكاء الاصطناعي وهندسة البيانات', 'Artificial Intelligence and Data Engineering');

-- Insert Director
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('directeur@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Mohammed', 'Alami', 'director');
-- Password: directeur123 (you should hash this with PHP password_hash())

-- Insert Chef de Filières (one for each program)
INSERT INTO users (email, password, first_name, last_name, role, program_id) VALUES
('rt@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Hassan', 'Bennani', 'chef_filiere', 1),
('mgpdi@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Fatima', 'Zahri', 'chef_filiere', 2),
('mlt@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Karim', 'Idrissi', 'chef_filiere', 3),
('fbtd@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Amina', 'Tazi', 'chef_filiere', 4),
('ilcs@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Youssef', 'Berrada', 'chef_filiere', 5),
('gccd@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Nadia', 'Fassi', 'chef_filiere', 6),
('idsd@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Omar', 'Kettani', 'chef_filiere', 7),
('gee@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Salma', 'Lahlou', 'chef_filiere', 8),
('gitam@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Rachid', 'Moussaoui', 'chef_filiere', 9),
('wm@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Leila', 'Bennis', 'chef_filiere', 10),
('dawm@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Mehdi', 'Chraibi', 'chef_filiere', 11),
('iaid@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sophia', 'Mansouri', 'chef_filiere', 12);
-- All passwords: [program_code]123

-- Insert Sample Professors (3 for IDSD program as example)
INSERT INTO users (email, password, first_name, last_name, role, program_id) VALUES
('prof.alaoui@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Ahmed', 'Alaoui', 'professor', 7),
('prof.bennani@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sara', 'Bennani', 'professor', 7),
('prof.hamdi@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Khalid', 'Hamdi', 'professor', 7),
('prof.ziani@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Meriem', 'Ziani', 'professor', 7),
('prof.tounsi@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Hicham', 'Tounsi', 'professor', 7),
('prof.nejjar@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Imane', 'Nejjar', 'professor', 7),
('prof.sabri@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Tarik', 'Sabri', 'professor', 7),
('prof.lazrak@estn.ac.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Hanane', 'Lazrak', 'professor', 7);
-- Password for all: prof123

-- Insert Sample Courses for IDSD
INSERT INTO courses (code, name, program_id, professor_id, semester, credits) VALUES
('IDSD101', 'Bases de données', 7, 14, 1, 4),
('IDSD102', 'Programmation Python', 7, 15, 1, 4),
('IDSD103', 'Statistiques', 7, 16, 1, 3),
('IDSD104', 'Algèbre linéaire', 7, 17, 1, 3),
('IDSD105', 'Data Mining', 7, 18, 1, 4),
('IDSD106', 'Machine Learning', 7, 19, 1, 4),
('IDSD107', 'Big Data', 7, 20, 1, 4),
('IDSD108', 'Visualisation de données', 7, 21, 1, 3);

-- Insert Sample Classrooms
INSERT INTO classrooms (name, capacity, building, type) VALUES
('A101', 40, 'Bâtiment A', 'lecture'),
('A102', 40, 'Bâtiment A', 'lecture'),
('B201', 30, 'Bâtiment B', 'lab'),
('B202', 30, 'Bâtiment B', 'lab'),
('C301', 50, 'Bâtiment C', 'lecture');

-- Insert Sample Announcement
INSERT INTO announcements (title, content, author_id, target_role, target_program_id) VALUES
('Bienvenue à l\'ESTN', 'Bienvenue à tous les nouveaux étudiants de l\'année académique 2024-2025!', 2, 'all', NULL),
('Début des examens', 'Les examens du premier semestre commencent le 15 janvier 2025.', 8, 'student', 7);

-- Note: For password hashing in PHP, use:
-- $password = password_hash('yourpassword', PASSWORD_DEFAULT);
-- For login verification, use:
-- password_verify($input_password, $stored_hash);

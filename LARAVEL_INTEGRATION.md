# Laravel Integration Guide

This document explains how Laravel has been integrated into the ESTN Connect project and how to use it.

## Project Structure

```
ESTN ConnectNewV/
├── src/                          # React frontend source
├── public/                        # Frontend public assets
├── package.json                   # Frontend dependencies
├── vite.config.ts                 # Frontend build config
├── laravel-backend/               # Laravel backend
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── AuthController.php
│   │   │   │   ├── StudentController.php
│   │   │   │   ├── ProfessorController.php
│   │   │   │   └── CourseController.php
│   │   │   └── Middleware/
│   │   ├── Models/
│   │   │   ├── User.php
│   │   │   ├── Student.php
│   │   │   ├── Professor.php
│   │   │   └── Course.php
│   │   └── Services/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   ├── routes/
│   │   ├── api.php                # API routes
│   │   └── web.php
│   ├── config/
│   │   └── cors.php               # CORS configuration
│   ├── composer.json              # PHP dependencies
│   ├── .env.example               # Environment template
│   ├── SETUP.md                   # Setup instructions
│   └── README.md                  # Backend documentation
└── README.md                       # Main project README
```

## Getting Started

### Prerequisites

1. **PHP 8.2+** - [Download](https://www.php.net/downloads)
2. **Composer** - [Download](https://getcomposer.org/download/)
3. **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/mysql/)
4. **Node.js & npm** - [Download](https://nodejs.org/)

### Installation Steps

#### 1. Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

#### 2. Backend Setup

```bash
cd laravel-backend
composer install
cp .env.example .env
php artisan key:generate
```

Update `.env` with your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=estn_connect
DB_USERNAME=root
DB_PASSWORD=your_password
```

Create the database:

```bash
mysql -u root -p -e "CREATE DATABASE estn_connect;"
```

Run migrations:

```bash
php artisan migrate
```

Start the backend:

```bash
php artisan serve
```

Backend runs on `http://localhost:8000`

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register a new user
- **POST** `/api/auth/login` - Login user
- **POST** `/api/auth/logout` - Logout user (requires token)
- **GET** `/api/auth/me` - Get current user (requires token)

### Students

- **GET** `/api/students` - List all students
- **POST** `/api/students` - Create a new student
- **GET** `/api/students/{id}` - Get student details
- **PUT** `/api/students/{id}` - Update student
- **DELETE** `/api/students/{id}` - Delete student

### Professors

- **GET** `/api/professors` - List all professors
- **POST** `/api/professors` - Create a new professor
- **GET** `/api/professors/{id}` - Get professor details
- **PUT** `/api/professors/{id}` - Update professor
- **DELETE** `/api/professors/{id}` - Delete professor

### Courses

- **GET** `/api/courses` - List all courses
- **POST** `/api/courses` - Create a new course
- **GET** `/api/courses/{id}` - Get course details
- **PUT** `/api/courses/{id}` - Update course
- **DELETE** `/api/courses/{id}` - Delete course

## Authentication

The API uses **Laravel Sanctum** for token-based authentication.

### Login Flow

1. User sends credentials to `/api/auth/login`
2. Server returns a token
3. Client stores the token (localStorage/sessionStorage)
4. Client includes token in `Authorization` header for subsequent requests

### Example Request with Token

```javascript
const response = await fetch('http://localhost:8000/api/students', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
});
```

## Frontend Integration

### Connecting to Backend

Update your React components to call the Laravel API:

```typescript
const API_URL = 'http://localhost:8000/api';

// Login
const login = async (email: string, password: string) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
};

// Get students
const getStudents = async (token: string) => {
  const response = await fetch(`${API_URL}/students`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};
```

## Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- password
- role (student, professor, admin)
- email_verified_at
- remember_token
- timestamps

### Students Table
- id (Primary Key)
- user_id (Foreign Key → users)
- student_id (Unique)
- department
- enrollment_date
- timestamps

### Professors Table
- id (Primary Key)
- user_id (Foreign Key → users)
- employee_id (Unique)
- department
- specialization
- hire_date
- timestamps

### Courses Table
- id (Primary Key)
- professor_id (Foreign Key → professors)
- course_code (Unique)
- title
- description
- credits
- semester
- capacity
- timestamps

### Course_Student Table (Pivot)
- id (Primary Key)
- course_id (Foreign Key → courses)
- student_id (Foreign Key → students)
- enrolled_at
- Unique constraint on (course_id, student_id)

## Development Workflow

### Running Both Frontend and Backend

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd laravel-backend
php artisan serve
```

### Creating New Features

#### Backend (Laravel)

1. Create a migration:
   ```bash
   php artisan make:migration create_table_name
   ```

2. Create a model:
   ```bash
   php artisan make:model ModelName
   ```

3. Create a controller:
   ```bash
   php artisan make:controller ModelNameController --api
   ```

4. Add routes in `routes/api.php`

#### Frontend (React)

1. Create a new component in `src/components/`
2. Add API calls using fetch or a library like `axios`
3. Use React hooks for state management

## Common Commands

```bash
# Database
php artisan migrate              # Run migrations
php artisan migrate:rollback     # Rollback last migration
php artisan migrate:fresh        # Reset and re-run migrations
php artisan seed                 # Run seeders

# Models & Controllers
php artisan make:model ModelName -m -c    # Model + Migration + Controller
php artisan make:controller ControllerName --api

# Cache & Config
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Testing
php artisan test

# Interactive Shell
php artisan tinker
```

## Troubleshooting

### CORS Errors

If you see CORS errors in the browser console:

1. Check that `CORS_ALLOWED_ORIGINS` in `.env` includes your frontend URL
2. Ensure the backend is running on `http://localhost:8000`
3. Clear browser cache and try again

### Database Connection Errors

1. Verify MySQL is running
2. Check credentials in `.env`
3. Ensure the database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Token Errors

1. Ensure token is included in `Authorization` header
2. Check token format: `Bearer {token}`
3. Verify token hasn't expired

### Port Already in Use

If port 8000 is already in use:

```bash
php artisan serve --port=8001
```

Then update `CORS_ALLOWED_ORIGINS` in `.env` accordingly.

## Deployment

### Production Checklist

1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false` in `.env`
3. Run `php artisan config:cache`
4. Run `php artisan route:cache`
5. Set proper file permissions:
   ```bash
   chmod -R 775 storage bootstrap/cache
   ```
6. Use a production web server (Nginx/Apache)
7. Set up proper database backups

## Resources

- [Laravel Documentation](https://laravel.com/docs)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

## Support

For issues or questions, refer to the individual README files:
- Frontend: See main `README.md`
- Backend: See `laravel-backend/README.md`

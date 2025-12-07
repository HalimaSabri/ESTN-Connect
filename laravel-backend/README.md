# ESTN Connect - Laravel Backend

This is the Laravel backend API for the ESTN Connect application.

## Prerequisites

- PHP 8.2 or higher
- Composer
- MySQL 8.0 or higher
- Node.js & npm (for frontend development)

## Installation

### 1. Install PHP Dependencies

```bash
cd laravel-backend
composer install
```

### 2. Setup Environment Variables

```bash
cp .env.example .env
php artisan key:generate
```

Update the `.env` file with your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=estn_connect
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 3. Create Database

```bash
# Create the database in MySQL
mysql -u root -p -e "CREATE DATABASE estn_connect;"

# Run migrations
php artisan migrate
```

### 4. Start the Development Server

```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

## API Endpoints

The API follows RESTful conventions. Key endpoints include:

- **Authentication**: `/api/auth/*`
- **Students**: `/api/students`
- **Professors**: `/api/professors`
- **Courses**: `/api/courses`

See `API_ENDPOINTS_GUIDE.md` in the root directory for detailed endpoint documentation.

## Project Structure

```
laravel-backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   ├── Middleware/
│   │   └── Requests/
│   ├── Models/
│   └── Services/
├── database/
│   ├── migrations/
│   ├── seeders/
│   └── factories/
├── routes/
│   ├── api.php
│   └── web.php
├── config/
├── storage/
└── tests/
```

## Development

### Running Tests

```bash
php artisan test
```

### Database Migrations

Create a new migration:

```bash
php artisan make:migration create_table_name
```

Run migrations:

```bash
php artisan migrate
```

Rollback migrations:

```bash
php artisan migrate:rollback
```

### Creating Models & Controllers

```bash
php artisan make:model ModelName -m -c
```

This creates a model, migration, and controller.

## CORS Configuration

The backend is configured to accept requests from the React frontend running on `http://localhost:5173` or `http://localhost:3000`. Update the `CORS_ALLOWED_ORIGINS` in `.env` if needed.

## Authentication

The API uses Laravel Sanctum for API authentication. Tokens are issued upon login and should be included in the `Authorization` header for authenticated requests:

```
Authorization: Bearer {token}
```

## Deployment

For production deployment:

1. Set `APP_ENV=production` and `APP_DEBUG=false` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Ensure proper file permissions on `storage/` and `bootstrap/cache/`
5. Set up a proper web server (Nginx/Apache)

## Troubleshooting

### Database Connection Issues

- Ensure MySQL is running
- Check database credentials in `.env`
- Run `php artisan migrate --fresh` to reset migrations

### Permission Errors

```bash
chmod -R 775 storage bootstrap/cache
```

### Clear Cache

```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
```

## Support

For issues or questions, refer to the main project README or contact the development team.

# Laravel Backend Setup Guide

This guide will help you set up the Laravel backend for ESTN Connect.

## Quick Start (Windows)

### Step 1: Install Composer

If you don't have Composer installed, download it from [getcomposer.org](https://getcomposer.org/download/)

### Step 2: Navigate to Laravel Backend

```powershell
cd laravel-backend
```

### Step 3: Install Dependencies

```powershell
composer install
```

### Step 4: Generate Application Key

```powershell
php artisan key:generate
```

### Step 5: Configure Database

1. Open `.env` file
2. Update database credentials:
   ```
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=estn_connect
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```

3. Create the database in MySQL:
   ```powershell
   mysql -u root -p -e "CREATE DATABASE estn_connect;"
   ```

### Step 6: Run Migrations

```powershell
php artisan migrate
```

### Step 7: Start Development Server

```powershell
php artisan serve
```

The API will be available at `http://localhost:8000`

## Running Frontend & Backend Together

### Terminal 1 - Frontend (React)
```powershell
npm run dev
```
Frontend runs on `http://localhost:5173`

### Terminal 2 - Backend (Laravel)
```powershell
cd laravel-backend
php artisan serve
```
Backend runs on `http://localhost:8000`

## Common Issues

### Issue: "composer not found"
**Solution**: Install Composer from [getcomposer.org](https://getcomposer.org/download/)

### Issue: "PHP not found"
**Solution**: Install PHP from [php.net](https://www.php.net/downloads) or use a package manager

### Issue: "MySQL connection error"
**Solution**: 
- Ensure MySQL is running
- Check credentials in `.env`
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Issue: "CORS errors in browser"
**Solution**: Ensure `CORS_ALLOWED_ORIGINS` in `.env` includes your frontend URL

## Next Steps

1. Review the API endpoints in `API_ENDPOINTS_GUIDE.md`
2. Create your first model: `php artisan make:model Student -m -c`
3. Build out your API endpoints
4. Connect frontend to backend API

## Useful Commands

```powershell
# Create a new model with migration and controller
php artisan make:model ModelName -m -c

# Create a migration
php artisan make:migration create_table_name

# Run migrations
php artisan migrate

# Rollback last migration
php artisan migrate:rollback

# Clear all caches
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Run tests
php artisan test

# Tinker (interactive shell)
php artisan tinker
```

## Documentation

- [Laravel Documentation](https://laravel.com/docs)
- [Laravel API Documentation](https://laravel.com/api)
- [Sanctum Authentication](https://laravel.com/docs/sanctum)

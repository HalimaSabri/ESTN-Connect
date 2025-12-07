# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/17be2f99-0cab-48e2-856b-0a7aad4c3671

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/17be2f99-0cab-48e2-856b-0a7aad4c3671) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

Requirements:
- Node.js & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- PHP 8.2+ - [install PHP](https://www.php.net/downloads)
- Composer - [install Composer](https://getcomposer.org/download/)
- MySQL 8.0+ - [install MySQL](https://dev.mysql.com/downloads/mysql/)

### Frontend Setup

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

Frontend will be available at `http://localhost:5173`

### Backend Setup

See [Laravel Backend Setup Guide](./laravel-backend/SETUP.md) for detailed instructions.

Quick start:

```sh
cd laravel-backend
composer install
cp .env.example .env
php artisan key:generate
# Update .env with your database credentials
php artisan migrate
php artisan serve
```

Backend API will be available at `http://localhost:8000`

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

**Frontend:**
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

**Backend:**
- Laravel 11
- Laravel Sanctum (API Authentication)
- MySQL

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/17be2f99-0cab-48e2-856b-0a7aad4c3671) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

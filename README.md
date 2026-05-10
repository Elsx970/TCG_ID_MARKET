# TCG Marketplace

A modern Trading Card Game (TCG) Marketplace web application built with Laravel, React, Inertia.js, and Tailwind CSS. This application includes features like user authentication, shopping cart, checkout, integrated Midtrans payment gateway, user collections, and an admin dashboard.

## Tech Stack
- **Backend**: Laravel 13, PHP ^8.3
- **Frontend**: React 19, Inertia.js 3, Tailwind CSS 4, Vite
- **Payment Gateway**: Midtrans API

## Prerequisites
Before you begin, ensure you have the following installed on your local machine:
- [PHP](https://www.php.net/downloads) (>= 8.3)
- [Composer](https://getcomposer.org/download/)
- [Node.js and npm](https://nodejs.org/en/download/)
- MySQL or SQLite (Database)
- Git

## Installation & Setup Tutorial

Follow these steps to clone and run the project locally.

### 1. Clone the Repository
Open your terminal and run the following command to clone the repository to your local machine:
```bash
git clone <repository_url>
cd tcg_market
```
*(Note: Replace `<repository_url>` with the actual Git URL of this repository)*

### 2. Install PHP Dependencies
Run Composer to install all the required PHP packages:
```bash
composer install
```

### 3. Install Node.js Dependencies
Install all required JavaScript packages via npm:
```bash
npm install
```

### 4. Configure Environment Variables
Copy the example environment file and configure it:
```bash
cp .env.example .env
```

Open the `.env` file and configure your **Database** settings:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tcg_market
DB_USERNAME=root
DB_PASSWORD=
```
*(If you are using SQLite, just set `DB_CONNECTION=sqlite` and ensure `database/database.sqlite` exists).*

Next, configure your **Midtrans credentials** in the `.env` file for the payment gateway integration to work:
```env
MIDTRANS_MERCHANT_ID=your_merchant_id
MIDTRANS_CLIENT_KEY=your_client_key
MIDTRANS_SERVER_KEY=your_server_key
MIDTRANS_IS_PRODUCTION=false
```

### 5. Generate Application Key
Generate the Laravel application encryption key:
```bash
php artisan key:generate
```

### 6. Run Database Migrations
Run the migrations to create the required database tables:
```bash
php artisan migrate
```
*(If you have seeders to populate initial data, you can run `php artisan migrate --seed` instead).*

### 7. Run the Development Server
This project has a convenient single command to start the Laravel server, the React/Vite development server, and the queue listener all at once:
```bash
composer run dev
```

Alternatively, you could run them separately:
- Terminal 1: `php artisan serve`
- Terminal 2: `npm run dev`

### 8. Access the Application
Once the servers are running, open your web browser and navigate to:
**http://localhost:8000**

---

## Troubleshooting
- **Midtrans Payment Error (401 Unauthorized)**: Make sure your `MIDTRANS_SERVER_KEY` and `MIDTRANS_CLIENT_KEY` match your Midtrans Sandbox/Production environment and that `MIDTRANS_IS_PRODUCTION` is set correctly.
- **Inertia "Internal Server Error" on navigation**: Verify that all `npm run dev` processes are running and that no casing issues exist in your React file paths (e.g., `Pages/Auth/Login.tsx`).

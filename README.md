# Nexus Careers - Backend API

The backend API for **Nexus Careers**, a robust, secure Job Portal Management System designed to separate Admin and User functionalities. Built with **Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM**.

## 🚀 Live URL
The backend API is successfully deployed and running at:  
👉 **[https://nexuscareers-one.vercel.app/](https://nexuscareers-one.vercel.app/)**

**Default Admin Credentials**:
   - **Email**: `admin@tnp.com`
   - **Password**: `password123`

**Default User Credentials**:
   - **Email**: `user@tnp.com`
   - **Password**: `password123`

---

## 🛠️ Architecture & Tech Stack
- **Runtime Environment**: Node.js
- **Web Framework**: Express.js
- **Language**: TypeScript
- **Database ORM**: Prisma
- **Database Engine**: PostgreSQL
- **Security & Auth**: JWT (Access Token in memory/cookies, Refresh Token in httpOnly, SameSite cookie strategies), Password Hashing (bcryptjs).
- **Hosting Platform**: Vercel

---

## 🔒 Authentication & Security Highlights
- **Token Rotation System**: Generates short-lived Access Tokens (15m expiry) and long-lived Refresh Tokens (7d expiry) to minimize security risks.
- **Secure Cookie Transmissions**: Tokens are transmitted via `httpOnly` and `Secure` cookies with `sameSite: "none"` configured in production to support secure cross-origin exchanges between Vercel deployments.
- **Role Escalation Protection**: Public registration (`POST /api/auth/register`) enforces `role: "USER"` strictly to block unauthorized elevated privileges.
- **CORS Policies**: Custom origin authorization filter allowing localhost, the production web front, and all Vercel deployment preview links securely.

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/auth` / `/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register a new public user (always registers with `USER` role) | Public |
| **POST** | `/api/auth/login` | Login to receive credentials | Public |
| **POST** | `/auth/refresh` | Refresh an expired access token using the refresh cookie | Public |
| **POST** | `/auth/logout` | Revoke tokens and clear auth cookies | Public |
| **GET** | `/api/auth/me` | Fetch details of the currently authenticated user session | Authenticated |

### 💼 Jobs (`/api/jobs`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/jobs` | Retrieve paginated job postings (with category & experience filters) | Public |
| **POST** | `/api/jobs` | Create a new job vacancy posting | Admin Only |
| **PUT** | `/api/jobs/:id` | Update an existing job vacancy posting details | Admin Only |
| **DELETE** | `/api/jobs/:id` | Delete/archive a job posting | Admin Only |

### 📝 Applications (`/api/applications`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/applications` | Apply for a specific job vacancy (restricts double applications) | User Only |

---

## 📦 Database Schema (Prisma)
The database structure consists of three core relational models:
1. **User**: Stores profile identity, emails, hashed credentials, and application tracking histories. Roles are defined via an enum: `ADMIN` or `USER`.
2. **Job**: Holds vacancy criteria (title, category, experienceLevel, salary) and reference relation details of the posting Admin.
3. **Application**: Represents the polymorphic relationship linking a `User` (candidate) and a `Job` posting, verifying submission logs.

---

## 💻 Local Setup & Execution Guide

### 📋 Prerequisites
- **Node.js** (v18 or higher recommended)
- **NPM** (v9 or higher)
- A running **PostgreSQL** database instance (local or hosted, e.g. Neon, Supabase)

### 🛠️ Step-by-Step Installation

1. **Clone the backend directory**:
   ```bash
   cd tnp-job-portal-backend
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root of the backend folder using the variables outlined in `.env.example`:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/nexus_careers?schema=public"
   PORT=5000
   JWT_SECRET="your_super_secret_access_token_key"
   JWT_REFRESH_SECRET="your_super_secret_refresh_token_key"
   FRONTEND_URL="http://localhost:5173"
   NODE_ENV="development"
   ```

4. **Initialize Prisma Schema & Migrations**:
   Run database migrations to generate database schemas:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Populate Database (Seed Script)**:
   Load preconfigured seed data (pre-creates an Admin and sample User/Jobs):
   ```bash
   npx prisma db seed
   ```

   **Default Admin Credentials**:
   - **Email**: `admin@nexus.com`
   - **Password**: `AdminPassword123`

   **Default User Credentials**:
   - **Email**: `user@nexus.com`
   - **Password**: `UserPassword123`

6. **Start Local Development Server**:
   ```bash
   npm run dev
   ```
   The backend server will launch and bind to `http://localhost:5000`.

7. **Compile for Production Build**:
   To bundle TypeScript source to output directory `./dist`:
   ```bash
   npm run build
   ```

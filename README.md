# Store Rating App (Express + Prisma + React)

Implements the **FullStack Intern Coding Challenge - V1.1**.

## Stack
- **Backend:** Express.js, Prisma ORM
- **Database:** PostgreSQL (switchable to MySQL by changing `provider` in `prisma/schema.prisma`)
- **Frontend:** React (Vite), Axios, React Router

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL running locally (create database `store_rating`)

### 1) Backend
```bash
cd server
cp .env.example .env
# edit .env with your DB credentials + JWT_SECRET
npm i
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
```

### 2) Frontend
```bash
cd ../client
npm i
npm run dev
# open http://localhost:5173
```

### Demo Accounts (after seeding)
- Admin: `admin@example.com` / `Admin@123`
- Owner: `owner@example.com` / `Owner@123`
- User: `user@example.com` / `User@1234`

## Features
- Roles: Admin, User, Owner
- Signup/login, change password (API)
- Admin: stats, list users/stores with filtering
- User: browse/search stores, submit or update rating (1–5)
- Owner: see own store ratings, average rating

## Notes
- Validations follow the challenge requirements (name length, password policy, etc.).
- To use MySQL, set `provider = "mysql"` in `prisma/schema.prisma` and update `DATABASE_URL`.
```


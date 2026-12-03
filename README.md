# FinTrack – Personal Finance & Expense Management System

A full-stack starter application built with React (Vite), Node.js, Express and MongoDB.

## Features included
- User registration and login (bcrypt password hashing + JWT)
- Protected transaction CRUD APIs
- Income/expense categories
- Monthly budget CRUD APIs
- Savings goal CRUD APIs
- Dashboard summary and category analytics API
- Frontend pages for login, registration, dashboard, transactions, budgets and savings goals
- Basic client/server validation and centralized API error handling

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
# Add your MongoDB URI and a long JWT secret to backend/.env
npm install
npm run dev
```
Backend runs at http://localhost:5000.

### 2. Frontend
In a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend runs at http://localhost:5173.

## Important environment values
`backend/.env`
- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/fintrack`
- `JWT_SECRET=replace_with_a_long_random_secret`
- `CLIENT_URL=http://localhost:5173`

`frontend/.env`
- `VITE_API_URL=http://localhost:5000/api`

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET|POST /api/transactions`
- `PUT|DELETE /api/transactions/:id`
- `GET|POST /api/budgets`
- `PUT|DELETE /api/budgets/:id`
- `GET|POST /api/goals`
- `PUT|DELETE /api/goals/:id`
- `GET /api/analytics/summary`

All finance routes require `Authorization: Bearer <token>` and scope records to the authenticated user.

## Notes
This is a working educational foundation, not a financial institution or production security audit. Before real deployment, add rate limiting, stronger request validation, automated tests, secure cookie-based auth or carefully configured token storage, logging, backups and HTTPS. Never commit `.env` files.

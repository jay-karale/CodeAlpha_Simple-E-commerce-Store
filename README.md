# CodeAlpha Simple E-commerce Store

This repository contains a full-stack e-commerce store example with a React frontend, Node.js + Express backend, MongoDB database, and JWT authentication.

## Structure

- `backend/` — Express API, Mongoose models, authentication, and order processing.
- `frontend/` — React app with product listing, product detail pages, cart workflow, login/register, and checkout.

## Backend Setup

1. Navigate to `backend`:
   ```powershell
   cd CodeAlpha_Simple-E-commerce-Store\backend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create `.env` from `.env.example` and set values:
   ```powershell
   copy .env.example .env
   ```
4. Start MongoDB locally or set `MONGO_URI` for your database.
5. Seed example products:
   ```powershell
   npm run seed
   ```
6. Start the backend server:
   ```powershell
   npm run dev
   ```

## Frontend Setup

1. Navigate to `frontend`:
   ```powershell
   cd CodeAlpha_Simple-E-commerce-Store\frontend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the React app:
   ```powershell
   npm start
   ```

## API Overview

- `POST /api/auth/register` — create a user
- `POST /api/auth/login` — authenticate and receive JWT
- `GET /api/products` — list all products
- `GET /api/products/:id` — product details
- `POST /api/orders` — create an order (requires Authorization header)
- `GET /api/orders` — list current user orders (requires Authorization header)

## Notes

- The frontend uses `http://localhost:5000/api` by default for API calls.
- Authentication state is stored in local storage.
- Orders decrement product stock in the database.

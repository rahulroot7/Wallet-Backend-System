# Wallet Backend System

A secure RESTful Wallet Backend built using **Node.js**, **Express.js**, **Sequelize ORM**, and **MySQL**.

The application supports user authentication, role-based authorization, KYC workflow, ledger-based wallet transactions, and daily debit limit validation.

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- bcrypt
- express-validator

---

## Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt

### Authorization

- User Role
- Admin Role
- Protected Routes

### KYC Module

- Submit KYC
- View Pending KYC (Admin)
- Approve / Reject KYC (Admin)
- KYC Audit History

### Wallet Module

- Credit Wallet
- Debit Wallet
- Wallet Balance
- Wallet Transaction History

### Business Rules

- Ledger-based wallet (No balance column)
- Only KYC Approved users can Debit
- Daily Debit Limit ₹100000 per user
- Debit fails on insufficient balance
- Database Transactions for
  - Wallet Debit
  - KYC Approval

# Database Tables

- roles
- users
- kyc_requests
- kyc_audits
- wallet_transactions

---

# Installation

## Clone Repository

```bash
git clone https://github.com/rahulroot7/Wallet-Backend-System.git

cd wallet-backend
```

---

## Install Dependencies

```bash
npm install
```

---

## Create Database

```sql
CREATE DATABASE wallet_db;
```

---

## Configure Environment

Create a `.env` file.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=wallet_db
DB_USER=root
DB_PASSWORD=

JWT_SECRET=WalletSecret123

NODE_ENV=development
```

---

## Run Migrations

```bash
npm run migrate
```

---

## Run Seeders

```bash
npm run seed
```

This will create:

- USER Role
- ADMIN Role
- Default Admin User

Admin Credentials

```
Email:
admin@gmail.com

Password:
Admin@123
```

---

## Start Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

Server

```
http://localhost:5000
```



# Business Rules

- Wallet balance is calculated from transaction ledger.
- Wallet balance is not stored in the database.
- Only KYC approved users can debit.
- Daily debit limit is ₹100000.
- Database transactions ensure data consistency.

---

# Authentication

All protected APIs require

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Postman

Import the provided Postman Collection and execute the APIs in the order mentioned above.

---

# Author

Rahul Chaurasia

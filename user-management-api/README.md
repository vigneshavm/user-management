# **User Management API**

A **scalable Node.js API** for managing users with MySQL.
Includes **environment variables**, **input validation**, **parameterized queries**, and a **migration script** for sample data.

---

## **Features**

* REST API built with **Express.js**
* **MySQL** database integration using `mysql2/promise`
* **Input validation** with `express-validator`
* **Parameterized queries** to prevent SQL injection
* **Migration script** to create table and insert sample users
* **Environment variable configuration**
* Layered architecture for scalability (controllers, services, routes, middleware)

---

## **Folder Structure**

```
user-api/
│
├─ src/
│   ├─ config/            # Database and dotenv config
│   ├─ controllers/       # Route handlers
│   ├─ routes/            # Express routes
│   ├─ services/          # Business logic / DB queries
│   ├─ middlewares/       # Error handling & validation
│   ├─ utils/             # Logging utilities
│   └─ app.js             # Express app setup
│
├─ .env                   # Environment variables
├─ migrate.js             # Migration script
├─ server.js              # API entry point
└─ package.json
```

---

## **Setup Instructions**

### 1️⃣ Clone the repository

```bash
git clone <repo-url>
cd user-management-api
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=userdb
```

---

### 4️⃣ Run Migration Script

This creates the `users` table and inserts sample data:

```bash
node migrate.js
```

---

### 5️⃣ Start the Server

#### Development Mode (with auto-restart)

```bash
npm run dev
```

#### Production Mode

```bash
npm start
```

Server will run at `http://localhost:5000/`.

---

## **API Endpoints**

### **Get all users**

```http
GET /users
```

**Response:**

```json
[
  {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "age": 30,
    "gender": "male",
    "companyName": "Google",
    "role": "Software Engineer",
    "country": "USA",
    "createdAt": "2025-09-17T12:00:00.000Z"
  },
  ...
]
```

---

### **Get user by ID**

```http
GET /users/:id
```

**Response:**

```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "age": 30,
  "gender": "male",
  "companyName": "Google",
  "role": "Software Engineer",
  "country": "USA",
  "createdAt": "2025-09-17T12:00:00.000Z"
}
```

---

### **Create a new user**

```http
POST /users
Content-Type: application/json
```

**Request Body:**

```json
{
  "firstName": "Alice",
  "lastName": "Smith",
  "email": "alice.smith@example.com",
  "age": 28,
  "gender": "female",
  "companyName": "Amazon",
  "role": "Designer",
  "country": "Canada"
}
```

**Response:**

```json
{
  "message": "User created",
  "userId": 11
}
```

---

## **Notes**

* Uses **parameterized queries** to prevent SQL injection.
* Validation errors return **HTTP 400** with error details.
* Migration script uses **`INSERT IGNORE`** to prevent duplicate emails.
* For production, consider **using connection pools, proper logging, and a migration tool** like Sequelize CLI or Knex.js.

---

## **License**

ISC

---

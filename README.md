# 🛒 NourShop – E-commerce Web Application

## 📌 Description

NourShop is a full-stack e-commerce web application built using the PERN stack (PostgreSQL, Express.js, React.js, Node.js).
It allows users to browse products, manage their cart, and place orders, with an admin panel for managing products and categories.

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js + Express.js
* **Database:** PostgreSQL
* **Other:** REST API, CSS

---

## 📂 Project Structure

```
NOURSHOP/
│
├── back/                # Backend (Node.js / Express)
│   ├── config/          # Database configuration
│   ├── controllers/     # Business logic
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── .env             # Environment variables
│
├── front/               # Frontend (React)
│   ├── public/
│   ├── src/
│   │   ├── admin/       # Admin pages
│   │   ├── components/  # UI components
│   │   └── pages/       # Main pages
│   └── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/NOUR479/nourshop.git
cd nourshop
```

---

### 2️⃣ Database Setup

Make sure PostgreSQL is installed and running.

Create a database:

```sql
CREATE DATABASE nourshop;
```

Create a `.env` file inside `/back`:

```
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=nourshop
```

---

### 3️⃣ Run the Backend

```bash
cd back
npm install
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

### 4️⃣ Run the Frontend

```bash
cd front
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## 🔗 Features

* 🔐 User authentication
* 🛍️ Product management
* 🛒 Shopping cart
* 📦 Order system
* 🧑‍💼 Admin dashboard

---

## ⚠️ Notes

* Ensure PostgreSQL is running
* Check ports (3000 for frontend, 5000 for backend)
* Enable CORS in backend if needed

---

## 👩‍💻 Author

**NourElhouda Louhichi**
Software Engineering Student 

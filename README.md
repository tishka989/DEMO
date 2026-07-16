# 🍔 Food Delivery

A full-stack food delivery web application built with React, Node.js, Express, and MongoDB.

This project demonstrates a modern client-server architecture with user authentication, REST API integration, and database management.

---

# 🚀 Features

- User registration and login
- JWT Authentication
- Browse food menu
- Food categories
- Add and remove items from cart
- Responsive user interface
- REST API
- MongoDB database integration

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- React Router DOM
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

---

# 📂 Project Structure

```text
Food-Delivery/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Go to the project folder

```bash
cd YOUR_REPOSITORY
```

---

# 📦 Install Dependencies

### Frontend

```bash
cd frontend
npm install
```

### Backend

```bash
cd ../backend
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

# ▶️ Running the Project

## Start Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 🗄️ Database

This project uses **MongoDB** as its database.

You can connect either:

- MongoDB Atlas
- Local MongoDB Server

---

# 📡 API

The frontend communicates with the backend through a REST API.

Main resources include:

- Authentication
- Users
- Food
- Cart
- Orders

---

# 📸 Preview

You can place application screenshots inside a `screenshots` folder.

```text
screenshots/
```

Example:

```
Home Page

Menu

Cart

Login
```

---

# 🎯 Learning Goals

This project was created to practice:

- Full Stack Development
- REST API Design
- React Architecture
- Authentication with JWT
- MongoDB Integration
- Express.js Backend Development

---

# 👨‍💻 Author

Developed by Sergei(tishka989).

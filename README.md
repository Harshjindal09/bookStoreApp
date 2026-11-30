# 📚 BookStore App — Full-Stack MERN Application

A modern, responsive full-stack bookstore application built with the **MERN** stack (MongoDB, Express, React, Node.js), Vite, TailwindCSS, and DaisyUI.

---

## 📸 Screenshots

### 1. Home Page Hero & Navigation
![Home Hero](screenshots/01-home-hero.png)

### 2. Free Offered Courses (Interactive Carousel)
![Free Offered Courses](screenshots/02-free-books-section.png)

### 3. Course Catalog (Authenticated User View)
![Course Catalog](screenshots/05-course-catalog.png)

### 4. User Login Modal
![Login Modal](screenshots/03-login-modal.png)

### 5. User Signup Page
![Signup Page](screenshots/04-signup-page.png)

---

## ✨ Features

- **Book Catalog**: Browse a wide collection of books categorized into Free, Songs, Food, Sports, Entertainment, etc.
- **Dynamic Carousel**: Interactive slick carousel displaying free courses on the homepage.
- **User Authentication**: Secure user registration and login with hashed passwords (`bcryptjs`).
- **Protected Routes**: Course catalog route protected for authenticated users with instant redirect.
- **Embedded Database Fallback**: Built-in automatic in-memory MongoDB fallback with auto-seeding for quick zero-config local development.
- **Docker Ready**: Complete `Dockerfile` (multi-stage Nginx for frontend, Node for backend) and `docker-compose.yml` included.
- **Production Configurable**: Environment-based API endpoints (`VITE_BACKEND_URL`) for seamless cloud deployment (Render, Vercel, Railway, AWS).

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router DOM, TailwindCSS, DaisyUI, React Slick, React Hook Form, Axios, React Hot Toast
- **Backend**: Node.js, Express.js, Mongoose, Dotenv, Cors, BcryptJS
- **Database**: MongoDB (Atlas in production, local/in-memory fallback in development)
- **DevOps**: Docker, Docker Compose, Nginx

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js (v18+)
- npm

### 1. Clone & Install
```bash
git clone https://github.com/Harshjindal09/bookStoreApp.git
cd bookStoreApp

# Install backend dependencies
cd Backend && npm install && cd ..

# Install frontend dependencies
cd Frontend && npm install && cd ..

# Install root scripts (concurrently & puppeteer)
npm install
```

### 2. Run the Application
From the root folder, run:
```bash
npm start
```
- **Backend API**: [http://localhost:4001](http://localhost:4001)
- **Frontend App**: [http://127.0.0.1:5173](http://127.0.0.1:5173)

### 3. Capture Screenshots Anytime
```bash
npm run screenshots
```

---

## 🐳 Docker Deployment

Run the complete multi-container stack (Frontend + Backend + MongoDB) with a single command:

```bash
docker compose up --build -d
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4001`
- MongoDB: `localhost:27017`

To stop:
```bash
docker compose down
```

---

## 🌐 Cloud Deployment

### 1. MongoDB Atlas (Database)
1. Create a free M0 cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create database credentials and allow network access (`0.0.0.0/0`).
3. Obtain connection string (`mongodb+srv://...`).

### 2. Backend (Render / Railway)
- Deploy the `Backend` directory as a Node Web Service.
- Set environment variables:
  - `PORT=4001`
  - `MongoDBURI=<your-mongodb-atlas-uri>`

### 3. Frontend (Vercel / Render Static)
- Deploy the `Frontend` directory with Framework preset `Vite`.
- Set environment variable:
  - `VITE_BACKEND_URL=https://<your-backend-service-url>`

---

## 📄 License
ISC

# 🚀 TaskFlow - Full-Stack React Native & Node.js To-Do App

A modern, production-grade Full-Stack To-Do Application built with **React Native (Expo)** on the frontend, and **Node.js, Express, and MongoDB (Mongoose)** on the backend.

---

## 📁 Project Architecture

```
Demo/
├── backend/                  # Node.js + Express + MongoDB REST API
│   ├── src/
│   │   ├── config/           # MongoDB connection configuration
│   │   ├── controllers/      # Todo CRUD & stats business logic
│   │   ├── middleware/       # Global error handler & 404 middleware
│   │   ├── models/           # Mongoose schemas (Todo)
│   │   ├── routes/           # Express router endpoints
│   │   └── server.js         # Server bootstrap & middleware
│   ├── .env                  # Backend environment configuration
│   ├── .env.example
│   └── package.json
│
├── frontend/                 # React Native + Expo mobile & web client
│   ├── src/
│   │   ├── api/              # Backend API communication & auto-fallback
│   │   ├── components/       # Header, StatsCard, FilterBar, TodoItem, TodoModal, etc.
│   │   └── constants/        # Design system & color tokens
│   ├── App.js                # Main React Native application root
│   ├── app.json              # Expo configuration
│   ├── babel.config.js
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

## ⚡ Quick Start Guide

### 1. Start the Backend API

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Ensure MongoDB is running locally (`mongod` or MongoDB Compass), or add your MongoDB Atlas URI in `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
   NODE_ENV=development
   ```
3. Start the server:
   ```bash
   npm run dev
   # or
   npm start
   ```
   Backend will start at: `http://localhost:5000`

---

### 2. Start the React Native Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Start the Expo development server:
   ```bash
   npm run dev      # Run directly on Web (in your browser)
   # or
   npm start        # Open Expo development menu / QR code for mobile
   # or
   npm run web      # Run on Web
   # or
   npm run android  # Run in Android Emulator
   # or
   npm run ios      # Run in iOS Simulator
   ```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/todos` | List all todos with search, status, category, and sorting filters |
| `GET` | `/api/todos/:id` | Get a specific todo by ID |
| `POST` | `/api/todos` | Create a new task (`title`, `description`, `priority`, `category`, `dueDate`) |
| `PUT` | `/api/todos/:id` | Update an existing task |
| `PATCH` | `/api/todos/:id/toggle` | Toggle task completion status |
| `DELETE` | `/api/todos/:id` | Delete a task |
| `DELETE` | `/api/todos/actions/clear-completed` | Batch delete all completed tasks |
| `GET` | `/api/todos/stats/overview` | Productivity metrics (Total, Completed, Pending, Priority breakdown) |
| `GET` | `/api/health` | Server health check |

---

## ✨ Features

- 🎨 **Modern Dark UI**: Designed with glassmorphism, priority color indicators, and category badges.
- 📊 **Progress & Analytics**: Live progress bar calculating completion rates and urgent tasks.
- 🏷️ **Categorization & Priorities**: Organize by Work, Personal, Shopping, Health, and General with Low/Medium/High priorities.
- 🔍 **Live Search & Filtering**: Real-time filtering by status (`All`, `Active`, `Completed`) and categories.
- ⚙️ **Configurable API Endpoint**: Seamlessly switch between `localhost`, Android emulator, or LAN IP for physical device testing.
- 📱 **Cross-Platform**: Works smoothly across Web, Android, and iOS.

---

## 🌐 Deploy to Render.com

This repo is pre-configured with a **`render.yaml`** Blueprint.

1. Push this project to GitHub.
2. Go to **Render Dashboard** > **New +** > **Blueprint**.
3. Select this repository and enter your **MongoDB Atlas connection string**.
4. Click **Apply** to deploy both the Express API and Static React Native Web app automatically!

See [RENDER_DEPLOYMENT.md](file:///c:/Users/urj09/OneDrive/Documents/Demo/RENDER_DEPLOYMENT.md) for full instructions.


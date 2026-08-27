# 🚀 Render.com Deployment Guide

This repository includes a pre-configured **`render.yaml`** Blueprint file to deploy both the **Backend API** and the **Frontend Web App** to Render with a single click.

---

## 📋 Prerequisites

1. **GitHub / GitLab Account**: Push this project to a repository.
2. **MongoDB Atlas Account** (Free tier):
   - Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
   - Click **Connect** > **Drivers** > Copy your connection string:
     `mongodb+srv://<username>:<password>@cluster0.mongodb.net/todo_app?retryWrites=true&w=majority`
   - In Atlas Network Access, ensure `0.0.0.0/0` (Allow Access from Anywhere) is added so Render can connect.
3. **Render Account**: Sign up free at [render.com](https://render.com).

---

## ⚡ Deployment via Render Blueprint (Recommended)

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Render deployment"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. Go to your [Render Dashboard](https://dashboard.render.com).
3. Click **New +** in the top right > **Blueprint**.
4. Connect your GitHub repository.
5. Render will automatically detect the **`render.yaml`** file and display:
   - **`todo-backend`** (Node Web Service)
   - **`todo-frontend`** (Static Site)
6. When prompted for `MONGODB_URI`, paste your MongoDB Atlas connection string.
7. Click **Apply**.

Render will automatically build and deploy both services!

---

## 🛠️ Manual Deployment (Alternative)

If you prefer to configure services manually in the Render dashboard:

### 1. Deploy Backend Web Service
- Click **New +** > **Web Service**.
- Connect your GitHub repository.
- **Root Directory**: `backend`
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- Under **Environment Variables**, add:
  - `NODE_ENV`: `production`
  - `PORT`: `10000`
  - `MONGODB_URI`: `your_mongodb_atlas_connection_string`
- Click **Create Web Service**.

### 2. Deploy Frontend Static Site
- Click **New +** > **Static Site**.
- Connect your GitHub repository.
- **Root Directory**: `frontend`
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- Under **Redirects/Rewrites**:
  - **Type**: `Rewrite`
  - **Source**: `/*`
  - **Destination**: `/index.html`
- Click **Create Static Site**.

---

## 🔗 Linking Frontend to Backend on Render

Once your backend is live (e.g., `https://todo-backend-xxxx.onrender.com`), users opening your live frontend can:
1. Tap the **Settings** icon (top right) in the TaskFlow app.
2. Enter your live backend URL: `https://todo-backend-xxxx.onrender.com/api/todos`
3. Tap **Test & Save**.

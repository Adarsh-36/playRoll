# playRoll — Full-Stack Creator & Community Media Platform

[![Live Demo](https://img.shields.io/badge/Live_Demo-play--roll.vercel.app-FF0000?style=for-the-badge&logo=vercel&logoColor=white)](https://play-roll.vercel.app)
[![Backend API](https://img.shields.io/badge/API_Status-Render_Live-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://playroll.onrender.com/api/v1/healthcheck)
[![Stack](https://img.shields.io/badge/Stack-MERN-1DA1F2?style=for-the-badge&logo=mongodb&logoColor=white)](#tech-stack)

**playRoll** is an end-to-end content publishing and creator-audience engagement platform built on the MERN stack. Rather than separating long-form video broadcasting from real-time community discussions, playRoll unifies **high-definition video streaming**, **micro-blogging community feeds**, **curated playlists**, and **creator analytics** inside a single authenticated ecosystem.

---

## Core Capabilities

* **Video Publishing & Adaptive Streaming:** Creators upload videos and custom thumbnails via `multipart/form-data` pipelines backed by **Multer** and **Cloudinary** (enforcing HTTPS `secure_url` delivery), complete with automatic duration extraction, view tracking, publish/unpublish toggling, and cascade deletion.
* **Community Feed & Micro-Blogging:** Creators and viewers publish short-form updates, engage in nested comment threads on both videos and posts, and interact through polymorphic likes.
* **Channel Subscriptions & Personalization:** Full channel profiles featuring custom cover banners, subscriber counts, subscription toggles, personalized watch history tracking, and liked-video libraries.
* **Curated Playlist Management:** Create, update, and organize videos into public/personal playlists with real-time total video and cumulative view aggregations.
* **Creator Studio Dashboard:** Real-time MongoDB aggregation pipelines compute total channel views, subscriber growth, video counts, and cross-video likes alongside inline content management.
* **Production-Grade Authentication:** Stateless JWT authentication using dual `HttpOnly`, `Secure`, `SameSite=None` cookies (`accessToken` + `refreshToken`) with silent Axios interceptor token rotation across cross-origin domains.

---

## Relational Data Schema & Entity Connections

playRoll uses **MongoDB** with **Mongoose** object modeling and multi-stage `$lookup` aggregation pipelines to connect 7 core collections around the central `User` entity:

![playRoll Database Schema](./docs/schema.png)

---

## System Architecture

![playRoll System Architecture](./docs/architecture.png)

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Redux Toolkit, React Router v6, Axios (with silent refresh interceptors), Tailwind CSS, Lucide Icons, React Hot Toast |
| **Backend** | Node.js, Express 5, Mongoose, `mongoose-aggregate-paginate-v2`, JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors` |
| **Media & Storage** | Multer (disk staging), Cloudinary SDK v2 (cloud video & image hosting) |
| **Database** | MongoDB Atlas |
| **Deployment** | Vercel (Frontend SPA with rewrite rules), Render (Backend Web Service) |

---

## Project Structure

```text
playRoll/
├── backend/
│   ├── public/temp/                # Temporary Multer staging directory
│   └── src/
│       ├── controllers/            # Business logic & MongoDB aggregation pipelines
│       ├── db/                     # MongoDB Atlas connection handler
│       ├── middlewares/            # JWT verification (strict & optional) and Multer config
│       ├── models/                 # Mongoose schemas (User, Video, Tweet, Playlist, etc.)
│       ├── routes/                 # Modular REST API v1 route definitions
│       ├── utils/                  # ApiError, ApiResponse, asyncHandler, Cloudinary helpers
│       ├── app.js                  # Express middleware, CORS, and route mounting
│       └── index.js                # Server entrypoint
└── frontend/
    ├── src/
    │   ├── api/                    # Axios instance & domain-specific API service modules
    │   ├── components/             # Reusable UI components (Video, Tweet, Comment, Common)
    │   ├── hooks/                  # Custom hooks (useAuth, useDebounce)
    │   ├── layouts/                # RootLayout & AuthLayout wrappers
    │   ├── pages/                  # Route views (Home, WatchVideo, Tweets, Channel, Dashboard, etc.)
    │   ├── store/                  # Redux Toolkit store & authSlice
    │   └── utils/                  # Formatters (views, duration, relative time) & constants
    └── vercel.json                 # SPA fallback routing configuration
```

---

## API Overview (`/api/v1`)

| Module | Base Endpoint | Key Operations |
| :--- | :--- | :--- |
| **Users & Auth** | `/api/v1/users` | Register (avatar/cover upload), Login, Logout, Refresh Token, Current User, Profile/Password updates, Channel Profile, Watch History |
| **Videos** | `/api/v1/videos` | Paginated feed with search/sort, Publish video + thumbnail, Watch details (increments views & history), Update, Cascade Delete, Toggle Publish |
| **Tweets** | `/api/v1/tweets` | Paginated community feed, User posts, Create, Edit, Delete |
| **Comments** | `/api/v1/comments` | Paginated video & tweet comments with like status, Add, Update, Delete |
| **Likes** | `/api/v1/likes` | Polymorphic toggles for videos, tweets, and comments; Fetch user's liked videos |
| **Subscriptions** | `/api/v1/subscriptions` | Toggle channel subscription, List channel subscribers, List subscribed channels |
| **Playlists** | `/api/v1/playlists` | Create playlist, Fetch user playlists, Playlist details, Add/Remove videos, Update, Delete |
| **Dashboard** | `/api/v1/dashboard` | Aggregated channel metrics (subscribers, views, videos, likes) & creator video list |
| **Healthcheck** | `/api/v1/healthcheck` | Service uptime verification endpoint |

---

## Local Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Adarsh-36/playRoll.git
cd playRoll
```

### 2. Configure & Run the Backend
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
MONGO_DB_URI=your_mongodb_atlas_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```
Start the backend server:
```bash
npm run dev
```

### 3. Configure & Run the Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Create a `.env` file inside `frontend/`:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```
Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.




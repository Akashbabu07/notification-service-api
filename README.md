# 🔔 Notification Service API

A scalable **REST + Real-Time Notification API** built with
Node.js, Express, MongoDB, JWT, and Socket.IO.

## 🚀 Features
- User authentication (JWT + HTTP-only cookies)
- Create & fetch notifications
- Mark notifications as read
- Real-time notifications using Socket.IO
- Rate limiting
- Input validation (Zod)
- Clean service-based architecture

## 🧠 Tech Stack
- Node.js (ES Modules)
- Express
- MongoDB + Mongoose
- Socket.IO
- JWT
- Zod

## 🔗 API Endpoints

### Auth
POST /api/auth/register  
POST /api/auth/login  
POST /api/auth/logout  

### Notifications
POST /api/notifications  
GET /api/notifications  
PATCH /api/notifications/:id/read  

## ⚙️ Environment Variables
PORT  
MONGO_URI  
JWT_SECRET  

## ▶️ Run Locally
npm install  
npm run dev

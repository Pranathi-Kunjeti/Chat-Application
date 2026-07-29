# 💬 MERN Real-Time Chat Application

A modern Full-Stack Real-Time Chat Application built with the MERN Stack featuring secure authentication, real-time messaging, image sharing, email integration, and a beautiful responsive UI.

## ✨ Features
- 🔐 Custom JWT Authentication (No third-party authentication)
- ⚡ Real-Time Messaging using Socket.io
- 🟢 Online/Offline User Presence
- 🔔 Notification & Typing Sounds (with sound toggle)
- 📨 Welcome Emails on user signup using Resend
- 🗂️ Image Uploads with Cloudinary
- 🧰 RESTful API built with Express.js
- 🧱 MongoDB for data persistence
- 🚦 API Rate Limiting & Bot Protection powered by Arcjet
- 🎨 Modern Responsive UI with React, Tailwind CSS & DaisyUI
- 🧠 State Management using Zustand
- 🧑‍💻 Git & GitHub Workflow (Branches, Pull Requests & Merges)
- 🚀 Deployment Ready (Free-tier friendly)
- ⚙️ Environment Variable Configuration

## 🛠️ Tech Stack

### Frontend

- React.js
- Tailwind CSS
- DaisyUI
- Zustand
- Axios
- Socket.io Client

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.io
- JSON Web Token (JWT)
- Cloudinary
- Resend
- Arcjet

## ⚙️ Environment Variables
```env
Create a .env file inside the backend directory and configure the following variables:

PORT=3000

MONGO_URI=your_mongodb_connection_string

NODE_ENV=development

JWT_SECRET=your_jwt_secret

RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=your_email_address
EMAIL_FROM_NAME=your_sender_name

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Pranathi-Kunjeti/<repository-name>.git

cd <repository-name>
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Start the Backend

```bash
npm run dev
```

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```
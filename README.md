# 🧠 CoIDE — Real-time Collaborative Code Editor

CoIDE is a **real-time collaborative code editor** with **integrated remote code execution** using JDoodle and Google’s Generative AI API.
It allows multiple users to edit, execute, and collaborate on code instantly — all through a web-based interface.

---

## 🚀 Features

* ⚡ **Real-time Collaboration:** Live code sync across users using **Socket.IO**
* 🧑‍💻 **Code Execution:** Integrated **JDoodle API** for secure remote execution
* 🧱 **Modular Architecture:** Separate **frontend (Vite + React)** and **backend (Express + Node.js)** for scalability
* 🌐 **Multi-user Rooms:** Users can create/join rooms for shared sessions
* 💾 **Low-latency updates** and robust error handling

---

## 🧰 Tech Stack

**Frontend:**

* React (Vite)
* Tailwind CSS
* Socket.IO Client
* Axios

**Backend:**

* Node.js
* Express.js
* Socket.IO
* JDoodle API

---

## ⚙️ Environment Variables

### 🔹 Backend (`/server/.env`)

```env
# Server Configuration
PORT=8000
CLIENT_ORIGIN=http://localhost:5173

# Google Generative AI API Key
GOOGLE=your_google_api_key

# JDoodle API Credentials
CLIENTID=your_jdoodle_client_id
CLIENTSECRET=your_jdoodle_client_secret
```

### 🔹 Frontend (`/client/.env`)

```env
VITE_BACKEND_URL=http://localhost:8000
```

---

## 🧩 Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/ayushtripathi1025/CoIDE.git
cd CoIDE
```

### 2️⃣ Setup the backend

```bash
cd server
npm install
```

### 3️⃣ Setup the frontend

```bash
cd ../client
npm install
```

### 4️⃣ Configure environment variables

Create `.env` files as shown above in both **frontend** and **backend** directories.

### 5️⃣ Run both servers

#### In two separate terminals:

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

Access the app at 👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🌐 Deployment

* **Frontend:** Deploy on [Vercel](https://vercel.com/)
* **Backend:** Deploy on [Render](https://render.com/)
* Update `CLIENT_ORIGIN` and `VITE_BACKEND_URL` in the environment configs before deployment.

---

## 🧑‍💻 Author

**Ayush Tripathi**
🎓 B.Tech (Information Technology) — Harcourt Butler Technical University
📫 [LinkedIn](https://www.linkedin.com/in/ayushtripathi1025/) | [GitHub](https://github.com/ayushtripathi1025)

---

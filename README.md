# AI-Powered Notes Management System (MERN)

A full-stack notes application built using the **MERN stack**, featuring **JWT-based authentication** and **AI-powered note summarization**. This project demonstrates a secure service-based architecture where AI logic is handled entirely on the backend to protect sensitive API keys.

---

## 🚀 Features

- 🔐 **Secure Auth:** User Registration and Login with encrypted passwords.
- 🛡️ **Protected Routes:** JWT-based authorization ensures users only access their own data.
- 📝 **CRUD Operations:** Create, View, and Delete personal notes.
- 🤖 **AI Summarization:** Generates concise summaries of long notes via backend AI integration.
- ⚡ **Clean Architecture:** Separated concerns between Frontend, Backend, and AI services.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (Functional Components, Hooks)
- **Axios** (API Management)
- **CSS3** (Responsive Design)

### Backend
- **Node.js & Express.js**
- **MongoDB & Mongoose** (Data Modeling)
- **JWT** (JSON Web Tokens for Session Management)
- **OpenAI API** (AI Text Processing)

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Create a new account | No |
| `POST` | `/api/auth/login` | User Login & Token Generation | No |
| `GET` | `/api/notes` | Fetch all notes for logged-in user | **Yes** |
| `POST` | `/api/notes` | Create a new note | **Yes** |
| `POST` | `/api/notes/summarize` | Process note content via AI | **Yes** |

---

## 🧠 AI Integration Logic
To maintain security, the application follows a **Server-Side Proxy** pattern:
1. The Frontend sends the note text to a protected Express route.
2. The Backend validates the user's JWT.
3. The Backend communicates with the OpenAI API using a **hidden Environment Variable**.
4. The summary is sent back to the client, ensuring the **API Key is never exposed**.

---

## 📁 Project Structure

```text
project-root/
├── client/          # React Frontend
│   └── src/
│       ├── api/     # Axios configurations
│       ├── auth/    # Login/Register logic
│       └── notes/   # Note components
└── server/          # Node.js Backend
    ├── routes/      # API Endpoints
    ├── models/      # MongoDB Schemas
    ├── middleware/  # JWT Auth Middleware
    └── server.js    # Entry Point

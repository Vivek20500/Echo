# 🗑️ ECHO

**ECHO** is a full-stack social media platform where users can share thoughts, discover random posts, interact with the community, and explore engaging discussions. It is built with the MERN stack and focuses on providing a clean, fast, and interactive user experience.

---

##  Features

-  Secure User Authentication (JWT)
-  Password Hashing using bcrypt
-  Create and View Posts
-  User Profiles
-  Search Users
-  "Make Me Feel Lucky" – Discover Random Posts
-  Post View Counter
-  Like System
-  Responsive UI
-  Fast REST API built with Express.js

---

##  Tech Stack

### Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

##  Project Structure

```
ECHO/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── auth/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

##  Installation

### Clone the repository

```bash
git clone https://github.com/Vivek20500/Echo.git
```

Move into the project

```bash
cd echo
```

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
FRONTEND=http://localhost:5173
```

Start the backend

```bash
node server.js
```

---

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend

```bash
npm run dev
```

---

##  Authentication

- JWT based authentication
- Passwords securely hashed using bcrypt
- Protected routes using middleware

---

##  Screenshots

#### Login Page
![alt text](image-2.png)
#### Home Feed
![alt text](image.png)
#### Profile Page
![alt text](image-1.png)

---

## Future Improvements

-  Comments
-  Notifications
-  Image Uploads
-  Pin Posts
-  Hashtags
-  Trending Section
-  Follow/Unfollow Users
-  Dark Mode
-  Progressive Web App (PWA)
-  Infinite Scrolling
-  Real-time Chat using Socket.io

---



## 📄 License

This project is licensed under the MIT License.

---

##  Author

**Vivek Verma**

- GitHub: https://github.com/Vivek20500/
- LinkedIn: https://www.linkedin.com/in/vivek-verma-b7701929a/

---

⭐ If you found this project helpful, consider giving it a star!
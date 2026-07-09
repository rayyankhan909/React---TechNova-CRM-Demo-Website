# 🚀 TechNova CRM Demo Website

A modern Full Stack CRM Demo Website built using **React.js**, **Node.js**, and **Express.js**. The project demonstrates a software company's landing page along with a working contact management system and a simple admin dashboard.

---

## 📌 Features

- ✅ Modern Responsive UI
- ✅ Single Page Application (SPA)
- ✅ Animated Hero Section
- ✅ Smooth Scrolling Navigation
- ✅ Contact Form with Backend Integration
- ✅ REST API using Express.js
- ✅ Contact Data Storage (JSON Database)
- ✅ Dummy Admin Login
- ✅ Admin Dashboard to View Submitted Contacts
- ✅ Mobile Responsive Design

---

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript (ES6+)
- Bootstrap 5
- HTML5
- CSS3
- React Icons
- React Type Animation

### Backend
- Node.js
- Express.js
- CORS

### Database
- JSON File Storage (contacts.json)

---

## 📂 Project Structure

```
TechNova/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── server.js
├── contacts.json
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1 Clone Repository

```bash
git clone https://github.com/yourusername/TechNova.git
```

---

### 2 Move into Project

```bash
cd TechNova
```

---

### 3 Install Dependencies

```bash
npm install
```

---

### 4 Start React App

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

### 5 Start Backend Server

```bash
node server.js
```

Backend runs on

```
http://localhost:5000
```

---

## 📡 REST API

### Submit Contact

```
POST /api/contact
```

Example Request

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "message": "I need a website."
}
```

---

### Get All Contacts

```
GET /api/contacts
```

Returns

```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@gmail.com",
    "message": "I need a website."
  }
]
```

---

## 🎯 Project Highlights

- Component-based React Architecture
- Express.js REST API
- Client-Server Communication
- Responsive Design
- Contact Management
- JSON Data Storage
- Modern UI/UX
- Reusable Components

---

## 📸 Screenshots

Add screenshots of:

- Home Page
- Contact Form
- Admin Login
- Dashboard

---

## 🔮 Future Improvements

- MongoDB Integration
- JWT Authentication
- User Registration
- Admin Role Management
- Email Notifications
- Search & Filter Contacts
- Contact Status Management
- Deployment on Vercel and Render

---

## 👨‍💻 Author

**Rayyan Juraid Khan**

Final Year Information Technology Student

Frontend Developer | React.js | Node.js | JavaScript | SQL | Python

GitHub:
https://github.com/yourusername

LinkedIn:
https://linkedin.com/in/yourprofile

---

## ⭐ If you like this project

Give this repository a ⭐ on GitHub.

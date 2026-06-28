# 🚀 Portfolio Backend API

RESTful backend service powering my personal portfolio website. Built with **Node.js**, **Express.js**, and **MySQL**, this API manages projects, skills, education, work experience, resume information, and contact messages through secure endpoints.

---

## 📌 Features

* RESTful API architecture
* CRUD operations for portfolio projects
* MySQL database integration
* Secure admin authentication
* Image upload support using multipart/form-data
* Contact form management
* Resume management
* Dynamic portfolio content
* Clean and modular Express.js structure

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MySQL
* JavaScript (ES6+)
* REST API
* Multer (File Uploads)
* Nodemon

---

# 📂 API Endpoints

## Projects

| Method | Endpoint               | Access |
| ------ | ---------------------- | ------ |
| GET    | `/api/projects`        | Public |
| GET    | `/api/projects/:id`    | Public |
| POST   | `/api/projects`        | Admin  |
| PUT    | `/api/projects/:id`    | Admin  |
| DELETE | `/api/projects/:id`    | Admin  |
| POST   | `/api/projects/upload` | Admin  |

---

## Skills

| Method | Endpoint      | Access |
| ------ | ------------- | ------ |
| GET    | `/api/skills` | Public |

---

## Education

| Method | Endpoint         | Access |
| ------ | ---------------- | ------ |
| GET    | `/api/education` | Public |

---

## Experience

| Method | Endpoint           | Access |
| ------ | ------------------ | ------ |
| GET    | `/api/experiences` | Public |

---

## Resume

| Method | Endpoint      | Access |
| ------ | ------------- | ------ |
| GET    | `/api/resume` | Public |
| PUT    | `/api/resume` | Admin  |

---

## Contact

| Method | Endpoint           | Access |
| ------ | ------------------ | ------ |
| POST   | `/api/contact`     | Public |
| GET    | `/api/contact`     | Admin  |
| DELETE | `/api/contact/:id` | Admin  |

---

## Authentication

| Method | Endpoint          | Access |
| ------ | ----------------- | ------ |
| POST   | `/api/auth/login` | Public |

Returns:

```json
{
  "ok": true
}
```

---

# 🔐 Authentication

All protected routes require the following request header:

```http
x-admin-password: <ADMIN_PASSWORD>
```

---

# 📁 File Uploads

Upload project images using:

```
POST /api/projects/upload
```

* Content-Type: `multipart/form-data`
* Field Name: `image`

Response:

```json
{
  "url": "/uploads/image-name.jpg"
}
```

Uploaded files are publicly available at:

```
GET /uploads/<filename>
```

---

# ⚙️ Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portfolio

ADMIN_PASSWORD=your_admin_password
```

---

# 🚀 Getting Started

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

## Run Production Server

```bash
npm start
```

---

# 📚 What I Learned

This project helped me strengthen my understanding of:

* REST API Development
* Express.js
* MySQL Database Design
* SQL Queries
* CRUD Operations
* Authentication
* File Upload Handling
* Backend Architecture
* Environment Variables
* API Testing

---

# 👨‍💻 Author

**Vivek Kumar**

Backend developed as part of my Full-Stack Portfolio project.

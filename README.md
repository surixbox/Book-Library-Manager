
# 📚 Book Library Manager

A full-stack Book Library Management System built with **Node.js, Express.js, MongoDB, and TypeScript**. This application provides a simple and efficient way to manage book records with complete CRUD functionality and book cover image uploads.

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
</p>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [Available Scripts](#-available-scripts)
- [API Documentation](#-api-documentation)
- [Image Upload](#-image-upload)
- [How It Works](#-how-it-works)
- [Author](#-author)

---

## 📌 Overview

**Book Library Manager** is a web-based application designed to simplify book record management.

It allows users to create, view, update, and delete book records through a user-friendly interface. The application uses a TypeScript-based Express.js backend, MongoDB for data storage, and Multer for handling book cover image uploads.

The project demonstrates practical implementation of RESTful APIs, backend architecture, database integration, file uploads, and TypeScript-based development.

## ✨ Features

- **Create Books** – Add new books to the library.
- **View Books** – Retrieve and display all available books.
- **Update Books** – Modify existing book information.
- **Delete Books** – Remove book records from the database.
- **Cover Image Upload** – Upload book cover images using Multer.
- **MongoDB Integration** – Store and manage book information using MongoDB.
- **Static File Serving** – Serve uploaded images through Express static middleware.
- **Type Safety** – Use TypeScript across the frontend and backend for better code reliability.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, TypeScript |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| File Upload | Multer |
| Development Tools | npm, Git, GitHub |

## 🏗️ Project Architecture

The application follows a modular backend structure that separates database configuration, data models, controllers, routes, and middleware.

```text
              Client (Browser)
                     |
                     v
             Frontend Interface
              HTML / CSS / TS
                     |
                     v
              Express Server
                     |
                     v
                API Routes
                     |
                     v
                Controllers
                 /       \
                v         v
           Mongoose    Multer
                |         |
                v         v
             MongoDB    Uploads
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Frontend | Provides the user interface and communicates with backend APIs. |
| Routes | Defines API endpoints and HTTP methods. |
| Controllers | Handles application logic and API requests. |
| Models | Defines the MongoDB document structure using Mongoose. |
| Middleware | Handles file uploads and centralized error handling. |
| Database | Stores book information in MongoDB. |

## 📂 Project Structure

```text
Book-Library-Manager/
│
├── config/
│   └── db.ts                  # Database connection
│
├── controllers/
│   └── bookController.ts      # Book-related business logic
│
├── middleware/
│   ├── errorHandler.ts        # Centralized error handling
│   └── upload.ts              # Multer upload configuration
│
├── models/
│   └── Book.schema.ts         # Book database schema
│
├── routes/
│   └── book.routes.ts         # Book API routes
│
├── public/
│   ├── app.ts                 # Frontend application logic
│   ├── index.html             # Main HTML page
│   └── style.css              # Application styling
│
├── uploads/                   # Uploaded book cover images
│
├── server.ts                  # Express server entry point
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
└── .gitignore                 # Git ignored files
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas account)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/surixbox/Book-Library-Manager.git
```

### 2. Navigate to the Project Directory

```bash
cd Book-Library-Manager
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory and add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Access the Application

Open your browser and navigate to:

```text
http://localhost:5000
```

## ⚙️ Environment Configuration

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port number for the Express server | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/book-library` |

> **Security Note:** Never commit your actual `.env` file or database credentials to GitHub. Add `.env` to `.gitignore`.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Compiles TypeScript files into JavaScript. |
| `npm start` | Runs the compiled application. |

## 🔗 API Documentation

The application exposes RESTful API endpoints for managing book records.

**Base URL:**

```text
http://localhost:5000/api/books
```

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/books` | Retrieve all books |
| `POST` | `/api/books` | Add a new book |
| `PUT` | `/api/books/:id` | Update an existing book |
| `DELETE` | `/api/books/:id` | Delete a book |

### HTTP Methods Explained

- **GET:** Fetches all available book records.
- **POST:** Creates a new book record.
- **PUT:** Updates an existing book using its ID.
- **DELETE:** Removes a book using its ID.

## 🖼️ Image Upload

The application uses **Multer**, a Node.js middleware, to handle book cover image uploads.

The image upload workflow includes:

1. The user selects a book cover image.
2. The frontend sends the image to the backend.
3. Multer processes the uploaded file.
4. The image is stored in the `uploads/` directory.
5. Express static middleware makes uploaded images accessible.

## 🔄 How It Works

1. The user interacts with the frontend interface.
2. The frontend sends HTTP requests to the Express.js backend.
3. Express routes direct requests to the appropriate controller.
4. Controllers process the requested operations.
5. Mongoose communicates with MongoDB to perform database operations.
6. Multer handles image uploads when required.
7. The backend returns the appropriate response to the frontend.

## 👨‍💻 Author

**SURYAKIRAN U**

B.E. Computer Science and Engineering Graduate

- GitHub: [@surixbox](https://github.com/surixbox)

---

<p align="center">
  <strong>Built with ❤️ using Node.js, Express.js, MongoDB, and TypeScript.</strong>
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>

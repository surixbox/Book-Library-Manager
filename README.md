# Book Library Manager

A full-stack Book Library Manager built with **Node.js, Express.js, MongoDB, and TypeScript**. It allows users to manage books through CRUD operations and upload book cover images using Multer.

## Features

- Add new books
- View all books
- Update existing book details
- Delete books
- Upload book cover images
- Store book details in MongoDB
- Serve uploaded images using Express static middleware
- Type-safe backend and frontend using TypeScript

## Tech Stack

**Frontend**
- HTML
- CSS
- TypeScript

**Backend**
- Node.js
- Express.js
- TypeScript
- Multer

**Database**
- MongoDB
- Mongoose

**Tools**
- Git & GitHub
- npm

## Project Structure

```text
book-library/
├── config/
│   └── db.ts
├── controllers/
│   └── bookController.ts
├── middleware/
│   ├── errorHandler.ts
│   └── upload.ts
├── models/
│   └── Book.schema.ts
├── routes/
│   └── book.routes.ts
├── public/
│   ├── app.ts
│   ├── index.html
│   └── style.css
├── uploads/
├── server.ts
├── package.json
├── tsconfig.json
└── .gitignore
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/surixbox/Book-Library-Manager.git
```

2. Navigate to the project directory:

```bash
cd Book-Library-Manager
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

6. Open the application:

```text
http://localhost:5000
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Compile TypeScript into JavaScript |
| `npm start` | Run the compiled application |

## API Endpoints

Base URL: `/api/books`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Get all books |
| POST | `/api/books` | Add a new book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

## Image Upload

Book cover images are uploaded using **Multer** and stored in the `uploads/` directory.

## Author

**Surya Kiran**

GitHub: [@surixbox](https://github.com/surixbox)

---

⭐ If you find this project useful, consider giving it a star!


const API = "/api/books";

const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const message = document.getElementById("message");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const coverImageInput = document.getElementById("coverImage");


bookForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (bookForm.dataset.editId) {
        await updateBook(bookForm.dataset.editId);
        return;
    }

    try {
        const formData = new FormData(bookForm);

        if (!coverImageInput.files.length) {
            throw new Error("Cover image is required");
        }

        const response = await fetch(`${API}/create-book`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        message.textContent = data.message;
        message.style.color = "green";

        bookForm.reset();
        getAllBooks();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});



async function getAllBooks() {
    try {
        const response = await fetch(`${API}/getAllbooks`, {
            method: "GET"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        bookList.innerHTML = "";

        if (data.allBooks.length === 0) {
            bookList.innerHTML = "<p>No books available</p>";
            return;
        }

        data.allBooks.forEach((book) => {
            const bookCard = document.createElement("div");

            bookCard.classList.add("book-card");

            bookCard.innerHTML = `
                <img src="/${book.coverImage}" alt="Book Cover">
                <h3>${book.title}</h3>
                <p>Author: ${book.author}</p>
                <p>${book.description}</p>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            `;

            const deleteBtn = bookCard.querySelector(".delete-btn");

            deleteBtn.addEventListener("click", () => {
                deleteBook(book._id);
            });

            const editBtn = bookCard.querySelector(".edit-btn");

            editBtn.addEventListener("click", () => {
                editBook(book);
            });

            bookList.appendChild(bookCard);
        });

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}



function editBook(book) {
    document.getElementById("title").value = book.title;
    document.getElementById("author").value = book.author;
    document.getElementById("description").value = book.description;

    formTitle.textContent = "Update Book";
    submitBtn.textContent = "Update Book";

    coverImageInput.required = false;

    bookForm.dataset.editId = book._id;
}



async function updateBook(id) {
    try {
        const formData = new FormData(bookForm);

        const response = await fetch(`${API}/update-books/${id}`, {
            method: "PUT",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        message.textContent = data.message;
        message.style.color = "green";

        bookForm.reset();

        delete bookForm.dataset.editId;

        formTitle.textContent = "Add Book";
        submitBtn.textContent = "Add Book";
        coverImageInput.required = true;

        getAllBooks();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}



async function deleteBook(id) {
    const confirmDelete = confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API}/delete-books/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        message.textContent = data.message;
        message.style.color = "green";

        getAllBooks();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}



getAllBooks();
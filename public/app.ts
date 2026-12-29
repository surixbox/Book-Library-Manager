const API: string = "/api/books";

const bookForm = document.getElementById("bookForm") as HTMLFormElement;
const bookList = document.getElementById("bookList") as HTMLElement;
const message = document.getElementById("message") as HTMLElement;
const formTitle = document.getElementById("formTitle") as HTMLElement;

const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;
const coverImageInput = document.getElementById("coverImage") as HTMLInputElement;
const descriptionInput = document.getElementById("description") as HTMLTextAreaElement;

type Book = {
    _id: string;
    coverImage: string;
    title: string;
    author: string;
    description: string;
};

async function getAllBooks(): Promise<void> {
    try {
        const response: Response = await fetch(`${API}/getAllbooks`, { method: "GET" });
        const data: { allBooks?: Book[]; message?: string } = await response.json();

        if (!response.ok) {
            throw new Error(data.message ?? "Failed to fetch books.");
        }

        bookList.innerHTML = "";

        const allBooks: Book[] = data.allBooks ?? [];

        if (allBooks.length === 0) {
            bookList.innerHTML = "<p>No books available</p>";
            return;
        }

        allBooks.forEach((book) => {
            const bookCard: HTMLDivElement = document.createElement("div");
            bookCard.classList.add("book-card");

            bookCard.innerHTML = `
                <img src="/${book.coverImage}" alt="Book Cover">
                <h3>${book.title}</h3>
                <p>Author: ${book.author}</p>
                <p>${book.description}</p>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            `;

            const deleteBtnEl: Element | null = bookCard.querySelector(".delete-btn");

            if (deleteBtnEl instanceof HTMLButtonElement) {
                deleteBtnEl.addEventListener("click", () => {
                    void deleteBook(book._id);
                });
            }

            const editBtnEl: Element | null = bookCard.querySelector(".edit-btn");

            if (editBtnEl instanceof HTMLButtonElement) {
                editBtnEl.addEventListener("click", () => {
                    editBook(book);
                });
            }

            bookList.appendChild(bookCard);
        });

    } catch (error: unknown) {
        const errMsg: string = error instanceof Error ? error.message : "An unexpected error occurred.";
        message.textContent = errMsg;
        message.style.color = "red";
    }
}


function editBook(book: Book): void {
const titleInputEl = document.getElementById("title") as HTMLInputElement;
const authorInputEl = document.getElementById("author") as HTMLInputElement;

    titleInputEl.value = book.title;
    authorInputEl.value = book.author;
    descriptionInput.value = book.description;

    formTitle.textContent = "Update Book";
    submitBtn.textContent = "Update Book";

    coverImageInput.required = false;

    bookForm.dataset.editId = book._id;
}


async function updateBook(id: string): Promise<void> {

    try {

        const formData: FormData = new FormData(bookForm);

        const response: Response = await fetch(`${API}/update-books/${encodeURIComponent(id)}`, 
        {
            method: "PUT",
            body: formData
        });

        const data: { message?: string } = await response.json();

        if (!response.ok) {

            throw new Error(data.message ?? "Failed to update the book.");

        }

        message.textContent = data.message ?? "";

        message.style.color = "green";

        bookForm.reset();

        delete bookForm.dataset.editId;

        formTitle.textContent = "Add Book";

        submitBtn.textContent = "Add Book";

        coverImageInput.required = true;

        await getAllBooks();

    } catch (error: unknown) {
        const errMsg: string = error instanceof Error ? error.message : "An unexpected error occurred.";
        message.textContent = errMsg;
        message.style.color = "red";
    }
}


async function deleteBook(id: string): Promise<void> {

    const confirmDelete: boolean = confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    try {
        const response: Response = await fetch(`${API}/delete-books/${encodeURIComponent(id)}`, { method: "DELETE" });
        const data: { message?: string } = await response.json();

        if (!response.ok) {
            throw new Error(data.message ?? "Failed to delete the book.");
        }

        message.textContent = data.message ?? "";
        message.style.color = "green";

        await getAllBooks();

    } catch (error: unknown) {
        const errMsg: string = error instanceof Error ? error.message : "An unexpected error occurred.";
        message.textContent = errMsg;
        message.style.color = "red";
    }
}


bookForm.addEventListener("submit", async (e: SubmitEvent): Promise<void> => {
    e.preventDefault();

    if (bookForm.dataset.editId) {
        await updateBook(bookForm.dataset.editId);
        return;
    }

    try {
        const formData: FormData = new FormData(bookForm);

        if (!coverImageInput.files || coverImageInput.files.length === 0) {
            throw new Error("Cover image is required");
        }

        const response: Response = await fetch(`${API}/create-book`, {
            method: "POST",
            body: formData
        });

        const data: { message?: string } = await response.json();

        if (!response.ok) {
            throw new Error(data.message ?? "Failed to create the book.");
        }

        message.textContent = data.message ?? "";
        message.style.color = "green";

        bookForm.reset();

        await getAllBooks();

    } catch (error: unknown) {
        const errMsg: string = error instanceof Error ? error.message : "An unexpected error occurred.";
        message.textContent = errMsg;
        message.style.color = "red";
    }
});


void getAllBooks();

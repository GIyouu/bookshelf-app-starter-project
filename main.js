const STORAGE_KEY = "BOOKSHELF_APPS";

let books = [];

// ================== LOCAL STORAGE ==================
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
}

// ================== TAMBAH BUKU ==================
function addBook(title, author, year, isComplete) {
  const newBook = {
    id: new Date().getTime(),
    title,
    author,
    year: Number(year),
    isComplete
  };

  books.push(newBook);
  saveData();
  renderBooks();
}

// ================== RENDER ==================
function renderBooks(filter = "") {
  const incomplete = document.querySelector("#incompleteBookList");
  const complete = document.querySelector("#completeBookList");

  incomplete.innerHTML = "";
  complete.innerHTML = "";

  let filteredBooks = books;

  if (filter) {
    filteredBooks = books.filter(book =>
      book.title.toLowerCase().includes(filter.toLowerCase())
    );
  }

  for (const book of filteredBooks) {
    const bookEl = document.createElement("div");
    bookEl.setAttribute("data-bookid", book.id);
    bookEl.setAttribute("data-testid", "bookItem");

    bookEl.innerHTML = `
      <h3 data-testid="bookItemTitle">${book.title}</h3>
      <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
      <p data-testid="bookItemYear">Tahun: ${book.year}</p>
      <div>
        <button data-testid="bookItemIsCompleteButton">
          ${book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca"}
        </button>
        <button data-testid="bookItemDeleteButton">Hapus Buku</button>
      </div>
    `;

    // tombol pindah
    bookEl.querySelector('[data-testid="bookItemIsCompleteButton"]')
      .addEventListener("click", () => toggleBook(book.id));

    // tombol hapus
    bookEl.querySelector('[data-testid="bookItemDeleteButton"]')
      .addEventListener("click", () => deleteBook(book.id));

    if (book.isComplete) {
      complete.appendChild(bookEl);
    } else {
      incomplete.appendChild(bookEl);
    }
  }
}

// ================== PINDAH RAK ==================
function toggleBook(id) {
  const book = books.find(b => b.id === id);
  book.isComplete = !book.isComplete;

  saveData();
  renderBooks();
}

// ================== HAPUS ==================
function deleteBook(id) {
  books = books.filter(b => b.id !== id);

  saveData();
  renderBooks();
}

// ================== EVENT FORM ==================
document.querySelector("#bookForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.querySelector("#bookFormTitle").value;
  const author = document.querySelector("#bookFormAuthor").value;
  const year = document.querySelector("#bookFormYear").value;
  const isComplete = document.querySelector("#bookFormIsComplete").checked;

  addBook(title, author, year, isComplete);

  this.reset();
});

// ================== SEARCH ==================
document.querySelector("#searchBook").addEventListener("submit", function(e) {
  e.preventDefault();

  const keyword = document.querySelector("#searchBookTitle").value;
  renderBooks(keyword);
});

// ================== LOAD AWAL ==================
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  renderBooks();
});
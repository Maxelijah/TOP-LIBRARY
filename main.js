let myLibrary = [];
const masterDiv = document.querySelector(".books");
const openBTN = document.querySelector(".openModal");
const closeBTN = document.querySelector(".closeModal");
const dialogWindow = document.querySelector(".dialogModal");
const libraryForm = document.querySelector(".form");
openBTN.addEventListener("click", () => {
  dialogWindow.showModal();
});

closeBTN.addEventListener("click", () => {
  dialogWindow.close();
});

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.info = function () {
    return ` The ${this.title} by ${this.author} , ${this.pages} , ${this.read}`;
  };
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

libraryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const authorName = document.querySelector("#bookAuthor").value;
  const bookTitle = document.querySelector("#bookTitle").value;
  const bookPages = document.querySelector("#bookPages").value;
  const readBook = document.querySelector("#readBook").value;

  let ternaryBook = readBook === 1 ? true : false;

  addBookToLibrary(bookTitle, authorName, bookPages, ternaryBook);
  displayLibrary(myLibrary);
  libraryForm.reset();
  dialogWindow.close();
});

const addBookToLibrary = function (title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  newBook.uid = crypto.randomUUID();
  myLibrary.push(newBook);
};

addBookToLibrary("1984", "George Orwell", 328, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);

const displayLibrary = function (myLibrary) {
  masterDiv.innerHTML = "";
  let bookNo = 0;

  myLibrary.forEach((e) => {
    const newDiv = document.createElement("div");
    newDiv.className = "divX";
    newDiv.dataset.id = e.uid;
    const hasRead = e.read === true ? `Book read` : `Yet to read`;
    newDiv.innerHTML += `
    <h4> BOOK ${(bookNo += 1)} </h4>
    <p> Book title : ${e.title}</p>
    <p> Book author : ${e.author}</p>
    <p> Pages : ${e.pages}</p>
    <p> Read : ${hasRead}</p>
    <button class="toggle-read btn">Toggle Read</button>
<button class="delete-book btn">Delete</button>
    `;
    masterDiv.appendChild(newDiv);
  });
};

masterDiv.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-book")) {
    const bookDiv = event.target.closest(".divX");
    const bookId = bookDiv.dataset.id;
    const newLib = myLibrary.filter((books) => {
      return books.uid !== bookId;
    });
    myLibrary = newLib;
    displayLibrary(newLib);
  }
});

masterDiv.addEventListener("click", (event) => {
  if (event.target.classList.contains("toggle-read")) {
    const bookDiv = event.target.closest(".divX");
    const bookId = bookDiv.dataset.id;
    const divToggle = myLibrary.find((books) => {
      return books.uid === bookId;
    });
    divToggle.toggleRead();
    // const readBook = document.querySelector(`[data-id="${bookId}"]`);
  }
  displayLibrary(myLibrary);
});

displayLibrary(myLibrary);

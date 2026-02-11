const books = [
  {
    title: "Yuguda and calculus(heat and properties of matter)",
    author: "yuguda and calculus",
    image: "../image/yuguda.png",
    pdf: "../books/yuguda.pdf",
  },
   { title: "Abu chem 101 and 121",
    author: "abu dept of chemistry",
    image: "../image/abu chem 101&121.png",
    pdf: "../books/ABU Chem 101 & 121.pdf"
   },
   { title: "Gens 101",
    author: "ABU",
    image: "../image/GENS101.png",
    pdf: "../books/GENS101.pdf"
   },
   { title: "MATH 101",
    author: "Abimbola",
    image: "../image/math 101 abim.png",
    pdf: "../books/Math 101.pdf"
   },
   { title: "The Longings of Mukthar Rice",
    author: "Dominic James Aboi",
    image: "../image/longings of mukthar rice.png",
    pdf: "../books/The Longings of Mukthar Rice.pdf"
   },
   { title: "Math 105",
    author: "Abimbola",
    image: "../image/Math 105.png",
    pdf: "../books/Math105.pdf"
   },
];

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const toggleButton = document.getElementById("darkModeToggle");

function displayBooks(filter = "") {
  bookGrid.innerHTML = "";

  books
    .filter(book => book.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach(book => {
      const bookCard = document.createElement("div");
      bookCard.className = "book-card";
      bookCard.innerHTML = `
        <img src="${book.image}" alt="${book.title}" />
        <div class="book-content">
          <div class="book-title">${book.title}</div>
          <div class="book-author">by ${book.author}</div>
          <a href="${book.pdf}" download class="buy-button">Download PDF</a>
        </div>
      `;
      bookGrid.appendChild(bookCard);
    });
}

if (searchInput && bookGrid) {
  searchInput.addEventListener("input", () => {
    displayBooks(searchInput.value);
  });
}
toggleButton.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});

if (bookGrid) {
  displayBooks();
}


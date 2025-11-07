const books = [
 
  { title: "To Kill a Mockingbird", category: "Fiction", cover: "https://covers.openlibrary.org/b/id/8228691-L.jpg" },
 
  { title: "Pride and Prejudice", category: "Fiction", cover: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { title: "The Hobbit", category: "Fantasy", cover: "https://covers.openlibrary.org/b/id/6979861-L.jpg" },
  { title: "Sapiens", category: "Non-Fiction", cover: "https://covers.openlibrary.org/b/id/10523327-L.jpg" },
  { title: "Steve Jobs", category: "Biography", cover: "https://covers.openlibrary.org/b/id/7222161-L.jpg" },
  { title: "The Da Vinci Code", category: "Mystery", cover: "https://covers.openlibrary.org/b/id/8231856-L.jpg" },
 
  { title: "A Brief History of Time", category: "Science", cover: "https://covers.openlibrary.org/b/id/240726-L.jpg" },
  { title: "Educated", category: "Biography", cover: "https://covers.openlibrary.org/b/id/10523329-L.jpg" },
  { title: "The Power of Now", category: "Self-Help", cover: "https://covers.openlibrary.org/b/id/10523330-L.jpg" },
  { title: "The History of the Ancient World", category: "History", cover: "https://covers.openlibrary.org/b/id/10523331-L.jpg" },
  { title: "Guns, Germs, and Steel", category: "History", cover: "https://covers.openlibrary.org/b/id/10523337-L.jpg" },
  { title: "The Silk Roads", category: "History", cover: "https://covers.openlibrary.org/b/id/10523338-L.jpg" },
  { title: "A People's History of the United States", category: "History", cover: "https://covers.openlibrary.org/b/id/10523339-L.jpg" },
 
  { title: "Dune", category: "Sci-Fi", cover: "https://covers.openlibrary.org/b/id/8101356-L.jpg" },
  
  { title: "Snow Crash", category: "Sci-Fi", cover: "https://covers.openlibrary.org/b/id/10523334-L.jpg" },
  { title: "The Martian", category: "Sci-Fi", cover: "https://covers.openlibrary.org/b/id/10523335-L.jpg" },
  
];

const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const historyList = document.getElementById("historyList");
const historyHeading = document.getElementById("historyHeading");
const themeSwitch = document.getElementById("themeSwitch");
const toggleBtn = document.getElementById("toggleHistoryBtn");
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

let history = JSON.parse(localStorage.getItem("borrowHistory")) || [];

function displayBooks(filter = "", selectedCategory = "All") {
  bookList.innerHTML = "";
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(filter.toLowerCase()) &&
    (selectedCategory === "All" || book.category === selectedCategory)
  );

  filteredBooks.forEach(book => {
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
      <img src="${book.cover}" alt="${book.title} cover" />
      <h3>${book.title}</h3>
      <p>${book.category}</p>
      <button onclick="borrowBook('${book.title}')">Borrow</button>
    `;
    bookList.appendChild(div);
  });
}

function borrowBook(title) {
  history.push({ title, date: new Date().toLocaleString() });
  localStorage.setItem("borrowHistory", JSON.stringify(history));
  updateHistory();
}

function updateHistory() {
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";
  const history = JSON.parse(localStorage.getItem("borrowHistory")) || [];
  history.forEach(entry => {
    const li = document.createElement("li");
    li.textContent = `${entry.title} - ${entry.date}`;
    historyList.appendChild(li);
  });
}

toggleBtn.addEventListener("click", () => {
  const isVisible = historyList.style.display === "block";
  historyList.style.display = isVisible ? "none" : "block";
  historyHeading.style.display = isVisible ? "none" : "block";
  toggleBtn.textContent = isVisible ? "Show Borrowed History" : "Hide Borrowed History";
});

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeSwitch.checked = true;
}

searchInput.addEventListener("input", () => {
  displayBooks(searchInput.value, categorySelect.value);
});

categorySelect.addEventListener("change", () => {
  displayBooks(searchInput.value, categorySelect.value);
});

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

displayBooks();
updateHistory();
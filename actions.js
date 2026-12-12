 
// home page 

const today = new Date();

const dateElement = document.getElementById("live-date");

if (dateElement) {
    dateElement.textContent = today.toLocaleDateString("en-GB");
}
// Books Data

const books = [

    // Horror Books
    {
        title: "Dracula",
        author: "Bram Stoker",
        year: 1897,
       
        category: "Horror",
        image: "dracula.jpeg"
    },

    {
        title: "Frankenstein",
        author: "Mary Shelley",
        year: 1818,
        
        category: "Horror",
        image: "Frankenstein.jpeg"
    },

    {
        title: "City of Nightmares",
        author: "Rebecca Schaeffer",
        year: 2023,
       
        category: "Horror",
        image: "city of nightmares.jpg"
    },

    // Psychology Books
    {
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        year: 2011,
       
        category: "Psychology",
        image: "thinking fast and slow.jpeg"
    },

    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        year: 2020,
       
        category: "Psychology",
        image: " psychology of money.jpeg"
    },

    // Science Fiction Books
    {
        title: "Dune",
        author: "Frank Herbert",
        year: 1965,
      
        category: "Science Fiction",
        image: "duna.jpeg"
    },

    {
        title: "The Time Machine",
        author: "H.G. Wells",
        year: 1895,
       
        category: "Science Fiction",
        image: "the time machine.jpeg"
    },
// Kids Books
    {
        title: "The Little Prince",
        author: "Antoine de Saint-Exupéry",
        year: 1943,
       
        category: "Kids",
        image: "the little prince.jpeg"
    },

];


// Display Books Function

function displayBooks(category, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    const filteredBooks = books.filter(
        book => book.category === category
    );

    container.innerHTML = filteredBooks.map(book => `

        <div class="book-card">

            <img src="${book.image}"
                 alt="${book.title}"
                 onerror="this.src='images/no-book.png'">

            <h3>${book.title}</h3>

            <p>Author: ${book.author}</p>

            <p>Year: ${book.year}</p>

            <p>ISBN: ${book.isbn}</p>

            <p>Available Copies: ${book.quantity}</p>

        </div>

    `).join("");

}


// Display All Categories

displayBooks("Horror", "horror-container");

displayBooks("Psychology", "psychology-container");

displayBooks("Science Fiction", "science-fiction-container");

displayBooks("Kids", "kids-container");




// ===============================
// 1. SEARCH FUNCTION
// ===============================


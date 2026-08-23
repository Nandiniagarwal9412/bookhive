

console.log("Welcome to BookHive! 📚");



const SITE_NAME = "BookHive";
const FOUNDED_YEAR = 2026;

console.log("Site:", SITE_NAME);
console.log("Founded:", FOUNDED_YEAR);




function updateGreeting() {
    const heroSubtitle = document.getElementById("hero-subtitle");

   
    if (!heroSubtitle) {
        return;
    }

    const currentHour = new Date().getHours();

    let greeting;

    if (currentHour < 12) {
        greeting = "Good Morning! 🌅";
    } else if (currentHour < 17) {
        greeting = "Good Afternoon! ☀️";
    } else {
        greeting = "Good Evening! 🌙";
    }

    heroSubtitle.textContent =
        `${greeting} Find your next great read.`;
}



function checkDOMElements() {
    const firstCard = document.querySelector(".book-card");
    const titleByQuery = document.querySelector("#hero-title");
    const allCardsQuery = document.querySelectorAll(".book-card");

    console.log("First book card:", firstCard);
    console.log("Hero title:", titleByQuery);
    console.log("Number of book cards:", allCardsQuery.length);
}




function attachAddToCartListeners() {

    const buttons = document.querySelectorAll(".add-to-cart");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            const bookId = parseInt(
                this.getAttribute("data-id")
            );

            if (typeof addToCart === "function") {

                addToCart(bookId);

            } else {

                console.error(
                    "addToCart function not found. Make sure cart.js is loaded before main.js."
                );

            }

        });

    });
}




function showLoader() {

    const container =
        document.getElementById("books-container");

    if (container) {

        container.innerHTML =
            '<div class="spinner"></div>';

    }

}




function loadBooks() {

    const container =
        document.getElementById("books-container");

  
    if (!container) {
        return;
    }

    if (typeof books === "undefined") {

        console.error(
            "Books data not found. Make sure books.js is loaded before main.js."
        );

        return;
    }

  
    showLoader();

  
    setTimeout(() => {

        renderBooks(books);

        attachAddToCartListeners();

        console.log(
            `${books.length} books rendered successfully.`
        );

    }, 500);

}




function demonstrateArrayMethods() {

    if (typeof books === "undefined") {
        return;
    }


  

    const titles =
        books.map(book => book.title);

    console.log("Book titles:", titles);


    const titlesWithPrices =
        books.map(book =>
            `${book.title} - ₹${book.price}`
        );

    console.log(
        "Titles with prices:",
        titlesWithPrices
    );


   
    const booksWithDiscount =
        books.map(book => ({

            ...book,

            discount: Math.round(
                (
                    (book.originalPrice - book.price)
                    / book.originalPrice
                ) * 100
            )

        }));

    console.log(
        "Books with discount:",
        booksWithDiscount
    );


   

    const availableBooks =
        books.filter(book => book.inStock);

    console.log(
        `${availableBooks.length} books in stock`
    );


    const fictionBooks =
        books.filter(
            book => book.category === "fiction"
        );

    console.log(
        "Fiction books:",
        fictionBooks
    );


    const cheapBooks =
        books.filter(
            book => book.price < 300
        );

    console.log(
        "Books under ₹300:",
        cheapBooks
    );


    const topRated =
        books.filter(
            book => book.rating >= 4.7
        );

    console.log(
        "Top rated books:",
        topRated
    );


    // Search
    const searchTerm = "atom";

    const matching =
        books.filter(book =>
            book.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

    console.log(
        "Search results:",
        matching
    );


   

    const totalPrice =
        books.reduce(
            (sum, book) => sum + book.price,
            0
        );

    console.log(
        "Total catalog value: ₹" + totalPrice
    );


    const totalRating =
        books.reduce(
            (sum, book) => sum + book.rating,
            0
        );

    const averageRating =
        totalRating / books.length;

    console.log(
        "Average rating:",
        averageRating.toFixed(1)
    );


  
    const byCategory =
        books.reduce(
            (groups, book) => {

                if (!groups[book.category]) {

                    groups[book.category] = [];

                }

                groups[book.category].push(book);

                return groups;

            },
            {}
        );

    console.log(
        "Books by category:",
        byCategory
    );



    const sortedByPriceLow =
        [...books].sort(
            (a, b) => a.price - b.price
        );

    const sortedByPriceHigh =
        [...books].sort(
            (a, b) => b.price - a.price
        );

    const sortedByRating =
        [...books].sort(
            (a, b) => b.rating - a.rating
        );

    const sortedByTitle =
        [...books].sort(
            (a, b) =>
                a.title.localeCompare(b.title)
        );


    console.log(
        "Price low to high:",
        sortedByPriceLow
    );

    console.log(
        "Price high to low:",
        sortedByPriceHigh
    );

    console.log(
        "Highest rated:",
        sortedByRating
    );

    console.log(
        "Alphabetical:",
        sortedByTitle
    );




    const wingsOfFire =
        books.find(
            book => book.id === 1
        );

    console.log(
        "Wings of Fire:",
        wingsOfFire
    );


    const index =
        books.findIndex(
            book => book.id === 5
        );

    console.log(
        "Rich Dad Poor Dad index:",
        index
    );




    const hasAtomicHabits =
        books.some(
            book =>
                book.title === "Atomic Habits"
        );

    console.log(
        "Has Atomic Habits:",
        hasAtomicHabits
    );


  

    const allWellRated =
        books.every(
            book => book.rating > 4
        );

    console.log(
        "Are all books rated above 4?",
        allWellRated
    );
}




document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            `${SITE_NAME} website loaded successfully! 📚`
        );

        updateGreeting();

        checkDOMElements();

        loadBooks();

        demonstrateArrayMethods();

    }
);
function renderBooks(bookList) {
    const container = document.getElementById("books-container");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (bookList.length === 0) {
        container.innerHTML = "<p>No books found.</p>";
        return;
    }

    bookList.forEach(book => {
        const card = document.createElement("article");

        card.className = "book-card";

        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">

            <h3>${book.title}</h3>

            <p class="author">${book.author}</p>

            <p class="rating">
                ⭐ ${book.rating} (${book.reviews} reviews)
            </p>

            <p class="price">₹${book.price}</p>

            ${
                book.inStock
                    ? `<button class="add-to-cart" data-id="${book.id}">
                        Add to Cart
                       </button>`
                    : `<button disabled>
                        Out of Stock
                       </button>`
            }
        `;

        container.appendChild(card);
    });
}
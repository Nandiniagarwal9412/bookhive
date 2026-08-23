
document.addEventListener("DOMContentLoaded", function () {

  
    const searchInput =
        document.getElementById("search-input");

    const categoryFilter =
        document.getElementById("category-filter");

    const sortSelect =
        document.getElementById("sort");



    if (
        !searchInput ||
        !categoryFilter ||
        !sortSelect
    ) {
        console.error(
            "Search/filter elements not found."
        );

        return;
    }


  

    function applyFilters() {

    
        let filteredBooks = [...books];


        const searchTerm =
            searchInput.value
                .trim()
                .toLowerCase();

        if (searchTerm) {

            filteredBooks =
                filteredBooks.filter(book =>

                    book.title
                        .toLowerCase()
                        .includes(searchTerm)

                    ||

                    book.author
                        .toLowerCase()
                        .includes(searchTerm)

                    ||

                    book.category
                        .toLowerCase()
                        .includes(searchTerm)

                );

        }

        const selectedCategory =
            categoryFilter.value;

        if (
            selectedCategory &&
            selectedCategory !== "all"
        ) {

            filteredBooks =
                filteredBooks.filter(book =>
                    book.category === selectedCategory
                );

        }

        const sortBy =
            sortSelect.value;

        switch (sortBy) {

            case "price-low":

                filteredBooks.sort(
                    (a, b) => a.price - b.price
                );

                break;


            case "price-high":

                filteredBooks.sort(
                    (a, b) => b.price - a.price
                );

                break;


            case "rating":

                filteredBooks.sort(
                    (a, b) => b.rating - a.rating
                );

                break;


            case "default":

                // Keep original books order
                break;

        }

        if (typeof renderBooks === "function") {

            renderBooks(filteredBooks);

        } else {

            console.error(
                "renderBooks() function not found. Make sure main.js is loaded before search.js."
            );

            return;
        }

        if (
            typeof attachAddToCartListeners ===
            "function"
        ) {

            attachAddToCartListeners();

        }

        showResultCount(
            filteredBooks.length
        );

    }

    function showResultCount(count) {

        let countDisplay =
            document.getElementById(
                "result-count"
            );
        if (!countDisplay) {

            countDisplay =
                document.createElement("p");

            countDisplay.id =
                "result-count";

            countDisplay.style.textAlign =
                "center";

            countDisplay.style.color =
                "#666";

            countDisplay.style.margin =
                "1rem 0";


            const grid =
                document.getElementById(
                    "books-container"
                );


            if (grid && grid.parentNode) {

                grid.parentNode.insertBefore(
                    countDisplay,
                    grid
                );

            }

        }
        if (countDisplay) {

            countDisplay.textContent =
                `Showing ${count} book${
                    count !== 1 ? "s" : ""
                }`;

        }

    }

    searchInput.addEventListener(
        "input",
        applyFilters
    );


    categoryFilter.addEventListener(
        "change",
        applyFilters
    );


    sortSelect.addEventListener(
        "change",
        applyFilters
    );

    setTimeout(() => {

        applyFilters();

    }, 600);

});
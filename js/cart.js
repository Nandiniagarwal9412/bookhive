
let cart = [];


const savedCart = localStorage.getItem("bookhive-cart");

if (savedCart) {
    try {
        cart = JSON.parse(savedCart);
    } catch (error) {
        console.error("Error loading cart:", error);
        cart = [];
    }
}


function addToCart(bookId) {
    // Make sure the books data exists
    if (typeof books === "undefined") {
        console.error("Books data not found.");
        return;
    }

 
    const book = books.find(book => book.id === bookId);

    if (!book) {
        alert("Book not found!");
        return;
    }

    if (!book.inStock) {
        alert("Sorry, this book is out of stock!");
        return;
    }

   
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
     
        existingItem.quantity += 1;
    } else {
        // Add new book to cart
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            image: book.image,
            quantity: 1
        });
    }

   
    saveCart();

 
    updateCartCount();

  
    showNotification(`Added "${book.title}" to cart! 🎉`);

    console.log("Current cart:", cart);
}



function saveCart() {
    localStorage.setItem(
        "bookhive-cart",
        JSON.stringify(cart)
    );
}



function updateCartCount() {
    const cartCountElement =
        document.getElementById("cart-count");

    if (!cartCountElement) {
        return;
    }

    
    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartCountElement.textContent = totalQuantity;
}



function showNotification(message) {
   
    const notification =
        document.createElement("div");

    notification.className = "notification";
    notification.textContent = message;

  
    document.body.appendChild(notification);

   
    setTimeout(() => {
        notification.remove();
    }, 3000);
}




updateCartCount();

console.log("Cart loaded successfully! 🛒");
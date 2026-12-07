// إضافة منتج إلي السلة
//  const addToCartButtons = document.querySelectorAll('.add-to-cart');
// const removeFromCartButtons = document.querySelectorAll('.remove-from-card');
// const cartCount = document.getElementById('cart-count');

// let count = 0;

// addToCartButtons.forEach(button => {

//     button.addEventListener('click', function() {

//         count++;

//         cartCount.textContent = count;

//     });

// });

// إزالة منتج إلي السلة
// removeFromCartButtons.forEach(button => {
//     button.addEventListener('click', function () {
//         if (count > 0){
//            count--; 
//         }
        
//         cartCount.textContent = count;
//         button.style.transform='translateY(-10px)';
//         setTimeout( () =>{
//           button.style.transform='translateY(0px)';   
//         },400);
//     });
// });

// التنقل بين المنتجات

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll("#skincarekits .product-card, #cleansers .product-card, #mosrtizers .product-card, #facemask .product-card,  #sunscreen .product-card, #serums .product-card ");
    const pageButtons = document.querySelectorAll(".page-btn");

    const itemsPerPage = 6;

    function showPage(pageNumber) {

        const start = (pageNumber - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        cards.forEach((card, index) => {

            if (index >= start && index < end) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
          
        });

    }

    // Show first page
    showPage(1);

    // Pagination buttons
    pageButtons.forEach(button => {

        button.addEventListener("click", function (e) {

            e.preventDefault();

            const page = parseInt(button.getAttribute("data-page"));

            showPage(page);

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });

});

// ازالة البراجراف
document.querySelectorAll("p").forEach(p => {
    p.remove();
});

document.querySelectorAll(".remove-from-card").forEach(button => {
    button.remove();
});

// إضافة الفوتر في جميع الصفحات
fetch("footer.html")
.then(Response => Response.text())
.then(data =>{
document.body.insertAdjacentHTML("beforeend" ,data);
});



// إضافة الناف البار في جميع الصفحات
// fetch("navbar.html")
// .then(response => response.text())
// .then(data => {
//     document.body.insertAdjacentHTML("afterbegin", data);

//     // تشغيل السلة بعد تحميل الناف بار
//     initCart();
// })
// .catch(error => console.log("Navbar error:", error));



function initCart() {

    // 1. Select Elements
    const sidebar = document.getElementById("sidebar");
    const openCart = document.getElementById("open-cart");
    const closeCart = document.querySelector(".sidebar-close");

    const cartItems = document.querySelector(".cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.querySelector(".cart-total");

    if (!sidebar || !openCart || !closeCart || !cartItems || !cartCount || !cartTotal) {
        console.error("Cart elements are missing from HTML");
        return;
    }

    // 2. Load Cart
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        cart = [];
    }

    // 3. Open Cart
    openCart.addEventListener("click", function () {
        sidebar.classList.add("active");
    });

    // 4. Close Cart
    closeCart.addEventListener("click", function () {
        sidebar.classList.remove("active");
    });

    // 5. Add Product
    document.addEventListener("click", function (e) {

        const addButton = e.target.closest(".add-to-cart");

        if (!addButton) return;

        const productCard = addButton.closest(".product-card, .siller");

        if (!productCard) return;

        const productInfo =
            productCard.querySelector(".siller-proudect") || productCard;

        const nameElement = productInfo.querySelector("h4, h5");
        const priceElement = productInfo.querySelector(".price");

        if (!nameElement || !priceElement) return;

        const name = nameElement.textContent.trim();

        const price = parseFloat(
            priceElement.textContent.replace(/[^\d.]/g, "")
        );

        if (!name || isNaN(price)) return;

        const existingProduct = cart.find(item =>
            item.name === name && item.price === price
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        renderCart();
    });

    // 6. Save Cart
    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // 7. Render Cart
    function renderCart() {

        cartItems.innerHTML = "";

        let total = 0;
        let count = 0;

        cart.forEach(function (product, index) {

            total += product.price * product.quantity;
            count += product.quantity;

            const item = document.createElement("div");
            item.classList.add("cart-item");

            const name = document.createElement("h4");
            name.textContent = product.name;

            const price = document.createElement("p");
            price.classList.add("price");
            price.textContent = "$" + product.price.toFixed(2);

            const quantity = document.createElement("div");
            quantity.classList.add("quantity");

            const minus = document.createElement("button");
            minus.type = "button";
            minus.textContent = "-";

            const number = document.createElement("span");
            number.textContent = product.quantity;

            const plus = document.createElement("button");
            plus.type = "button";
            plus.textContent = "+";

            const remove = document.createElement("button");
            remove.type = "button";
            remove.classList.add("remove-from-cart");
            remove.innerHTML = '<i class="fa-solid fa-trash"></i> Remove';

            // Events
            minus.addEventListener("click", function () {
                changeQuantity(index, -1);
            });

            plus.addEventListener("click", function () {
                changeQuantity(index, 1);
            });

            remove.addEventListener("click", function () {
                removeProduct(index);
            });

            quantity.append(minus, number, plus);

            item.append(name, price, quantity, remove);

            cartItems.appendChild(item);
        });

        cartCount.textContent = count;
        cartTotal.textContent = "$" + total.toFixed(2);

        saveCart();
    }

    // 8. Remove Product
    function removeProduct(index) {

        cart.splice(index, 1);

        saveCart();
        renderCart();
    }

    // 9. Change Quantity
    function changeQuantity(index, amount) {

        cart[index].quantity += amount;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        saveCart();
        renderCart();
    }

    // 10. Initial Render
    renderCart();
}

// Run Cart
document.addEventListener("DOMContentLoaded", initCart);

function removeItem(index){
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateTotal();
}

// فتح و غلق القائمة

const menuOpenButton =document.querySelector("#menu-open-button");
const menuCloseButton =document.querySelector("#menu-close-button");

 menuOpenButton.addEventListener("click", () =>{
 document.body.classList.toggle("show-mobile-menu")
});

menuCloseButton.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});


const dropBtn = document.querySelector(".drop-btn");
const dropdownMenu = document.querySelector(".dropdown-menu");

dropBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("show");
});



 var swiper1 = new Swiper('.mySwiper', {
        loop: true,
        speed:1500,
        autoplay:{
            delay:3500,
            disableOnInteraction:false,
        },
        scrollbar: {
          el: '.swiper-scrollbar',
          hide: true,
        },
      });

      
      var swiper2 = new Swiper('.mySwiper2', {
        loop: true,
        speed:1500,
        autoplay:{
            delay:3500,
            disableOnInteraction:false,
        },
        watchSlidesProgress: true,
        slidesPerView: 2,
        spaceBetween: 25,

        breakpoints:{
          992:{
         slidesPerView: 4,
        spaceBetween: 25,
          }
        },
        
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
      });

     // sidebar



document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // 1. Select Elements
  // =========================

  const sidebar = document.getElementById("sidebar");
  const openCart = document.getElementById("open-cart");
  const closeCart = document.querySelector(".sidebar-close");

  const cartItems = document.querySelector(".cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.querySelector(".cart-total");

  // التأكد إن عناصر السلة موجودة
  if (!sidebar || !cartItems || !cartCount || !cartTotal) {
    console.error("Cart elements are missing from HTML");
    return;
  }

  // =========================
  // 2. Load Cart
  // =========================

  let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = savedCart
    .filter(product =>
      product &&
      product.name &&
      product.price !== null &&
      product.price !== undefined &&
      !isNaN(Number(product.price))
    )
    .map(product => ({
      name: product.name,
      price: Number(product.price),
      quantity: Number(product.quantity) || 1
    }));

} catch (error) {
  cart = [];
}

  // =========================
  // 3. Open Cart
  // =========================

  if (openCart) {
    openCart.addEventListener("click", function () {
      sidebar.classList.add("active");
    });
  }

  // =========================
  // 4. Close Cart
  // =========================

  if (closeCart) {
    closeCart.addEventListener("click", function () {
      sidebar.classList.remove("active");
    });
  }

  // =========================
  // 5. Add Product
  // =========================

  document.addEventListener("click", function (e) {

    const addButton = e.target.closest(".add-to-cart");

    if (!addButton) return;

    const productCard = addButton.closest(".product-card, .siller");

    if (!productCard) {
      console.error("Product card not found");
      return;
    }

    const productInfo =
      productCard.querySelector(".siller-proudect") || productCard;

    const nameElement = productInfo.querySelector("h4, h5");
    const priceElement = productInfo.querySelector(".price");

    if (!nameElement || !priceElement) {
      console.error("Product name or price not found");
      return;
    }

    const name = nameElement.textContent.trim();

    const price = parseFloat(
      priceElement.textContent.replace(/[^\d.]/g, "")
    );

    if (!name || isNaN(price)) {
      console.error("Invalid product name or price");
      return;
    }

    // البحث عن المنتج بالاسم والسعر
    const existingProduct = cart.find(function (item) {
      return item.name === name && item.price === price;
    });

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

    console.log("Product added:", name);
  });

  // =========================
  // 6. Save Cart
  // =========================

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // =========================
  // 7. Render Cart
  // =========================

 function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function (product, index) {

        total += product.price * product.quantity;
        count += product.quantity;

        const item = document.createElement("div");
        item.classList.add("cart-item");

        // Product Name
        const name = document.createElement("h4");
        name.textContent = product.name;

        // Product Price
        const price = document.createElement("p");
        price.classList.add("price");
        price.textContent = "$" + product.price.toFixed(2);

        // Quantity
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

        // Remove Button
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
  // =========================
  // 8. Change Quantity
  // =========================

  function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }

    renderCart();
  }

  // =========================
  // 9. Initial Render
  // =========================

  renderCart();

});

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


const tabButtons = document.querySelectorAll('.tab-btn');
const menuCategories = document.querySelectorAll('.menu-category');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 1. إزالة الكلاس active من كل الأزرار والأقسام
        tabButtons.forEach(btn => btn.classList.remove('active'));
        menuCategories.forEach(cat => cat.classList.remove('active'));

        // 2. إضافة الكلاس active للزر الذي تم ضغطه
        button.classList.add('active');

        // 3. إظهار القسم المرتبط بهذا الزر
        const targetId = button.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    });
});    
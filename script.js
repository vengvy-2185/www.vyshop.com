/* =======================================================
   ១. មុខងារសម្រាប់ SLIDE SHOW (៣ ស្លាយ)
   ======================================================= */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const closeMenuBtn = document.getElementById("closeMenuBtn");

// បើក Menu
menuToggle.addEventListener("click", () => {
  navLinks.classList.add("active");
});

// បិទ Menu តាមរយៈប៊ូតុង X
closeMenuBtn.addEventListener("click", () => {
  navLinks.classList.remove("active");
});

// បិទ Side Menu ពេលចុចលើ Link ណាមួយ
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});
let index = 0;
const slidesElement = document.getElementById("slides");
const dots = document.querySelectorAll(".dot");
const totalSlides = 3;

function updateSlider() {
  slidesElement.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

function moveSlide(direction) {
  index += direction;
  if (index >= totalSlides) index = 0;
  else if (index < 0) index = totalSlides - 1;
  updateSlider();
}

document
  .getElementById("prevSlide")
  .addEventListener("click", () => moveSlide(-1));
document
  .getElementById("nextSlide")
  .addEventListener("click", () => moveSlide(1));

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updateSlider();
  });
});

setInterval(() => moveSlide(1), 5000);

/* =======================================================
   ២. ប្រព័ន្ធទិន្នន័យទំនិញក្នុងកន្ត្រក និង VIEW ALL
   ======================================================= */
let cart = []; // អារេសម្រាប់ផ្ទុកទំនិញក្នុងកន្ត្រក
const cartCountSpan = document.getElementById("cartCount");

// ទំនិញដែលនឹងបង្ហាញបន្ថែមពេលចុច View All
const extraProducts = [
  {
    name: "កាបូបស្ពាយបុរស",
    price: 35.0,
    img: "https://i.pinimg.com/1200x/8d/bf/c2/8dbfc2a1f2237bb9b7a3942afc497277.jpg",
  },
  {
    name: "នាឡិកាដៃទំនើប",
    price: 120.0,
    img: "https://i.pinimg.com/1200x/07/8c/c1/078cc1eb0a9058928e885416a56d9bb6.jpg",
  },
  {
    name: "វ៉ែនតាការពារថ្ងៃ",
    price: 15.5,
    img: "https://i.pinimg.com/736x/db/d6/dd/dbd6ddc7689ba42217ddcb8e24ddbf90.jpg",
  },
  {
    name: "កុំព្យូទ័រយួរដៃ",
    price: 550.0,
    img: "https://i.pinimg.com/1200x/97/22/7f/97227f94ad4415049f45d0012abee7ef.jpg",
  },
];

// ស្វែងរកប៊ូតុង View All (ពិនិត្យទាំងសរសេរខុស viweall និងសរសេរត្រូវ view-all)
const viewAllLink =
  document.querySelector(".viweall a") || document.querySelector(".view-all a");

if (viewAllLink) {
  viewAllLink.addEventListener("click", function (e) {
    e.preventDefault();
    const productGrid = document.getElementById("productGrid");

    // បើរក productGrid មិនឃើញ គឺមកពីអត់ទាន់មាន ID នេះក្នុង HTML
    if (!productGrid) {
      alert("រកមិនឃើញកន្លែងដាក់ទំនិញ (id='productGrid') នៅក្នុង HTML ឡើយ!");
      return;
    }

    extraProducts.forEach((prod) => {
      const newCard = document.createElement("div");
      newCard.classList.add("product-card");
      newCard.innerHTML = `
        <img src="${prod.img}" alt="${prod.name}" class="product-img">
        <div class="product-info">
          <div class="product-title">${prod.name}</div>
          <div class="product-price">$${prod.price.toFixed(2)}</div>
          <div class="btn-group">
            <button class="btn btn-cart add-to-cart-btn" data-name="${prod.name}">ដាក់កន្ត្រក</button>
            <button class="btn btn-buy" data-name="${prod.name}">ទិញ</button>
          </div>
        </div>
      `;
      productGrid.appendChild(newCard);
    });

    // លាក់ប៊ូតុង View all វិញ
    this.parentElement.style.display = "none";
  });
} else {
  console.log("រកមិនឃើញប៊ូតុង View All នៅក្នុងទំព័រនេះទេ។");
}
/* =======================================================
   ៣. មុខងារទិញទំនិញ (រើសទំហំ និងចំនួន)
   ======================================================= */
const buyModal = document.getElementById("buyModal");
let currentBuyingProduct = {};

// ចាប់ Event ពេលចុចប៊ូតុង "ទិញ" ឬ "ដាក់កន្ត្រក"
document.addEventListener("click", function (e) {
  if (
    e.target.classList.contains("btn-buy") ||
    e.target.classList.contains("add-to-cart-btn")
  ) {
    const card = e.target.closest(".product-card");
    currentBuyingProduct = {
      name: card.querySelector(".product-title").innerText,
      price: parseFloat(
        card.querySelector(".product-price").innerText.replace("$", ""),
      ),
      img: card.querySelector(".product-img").src,
      size: "S", // Default size
      qty: 1,
    };

    document.getElementById("buyModalTitle").innerText =
      currentBuyingProduct.name;
    document.getElementById("buyQty").value = 1;
    buyModal.style.display = "flex";
  }
});

// ការរើសទំហំ
document.querySelectorAll(".size-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".size-btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    currentBuyingProduct.size = this.getAttribute("data-size");
  });
});

// ការថែមថយចំនួន
document.getElementById("plusQty").addEventListener("click", () => {
  let qty = parseInt(document.getElementById("buyQty").value);
  qty++;
  document.getElementById("buyQty").value = qty;
  currentBuyingProduct.qty = qty;
});
document.getElementById("minusQty").addEventListener("click", () => {
  let qty = parseInt(document.getElementById("buyQty").value);
  if (qty > 1) {
    qty--;
    document.getElementById("buyQty").value = qty;
    currentBuyingProduct.qty = qty;
  }
});

// បញ្ជាក់ការទិញ និងរុញចូលកន្ត្រក
document.getElementById("confirmBuyBtn").addEventListener("click", () => {
  cart.push({ ...currentBuyingProduct });
  cartCountSpan.innerText = cart.length;
  buyModal.style.display = "none";
  alert(
    `បានដាក់ "${currentBuyingProduct.name}" ទំហំ (${currentBuyingProduct.size}) ចំនួន ${currentBuyingProduct.qty} ចូលក្នុងកន្ត្រក!`,
  );
  updateCartDisplay();
});

document
  .getElementById("closeBuyModal")
  .addEventListener("click", () => (buyModal.style.display = "none"));

/* =======================================================
   ៤. មុខងារបង្ហាញទំនិញក្នុងកន្ត្រក
   ======================================================= */
const cartModal = document.getElementById("cartModal");
const cartBtn = document.getElementById("cartBtn");

cartBtn.addEventListener("click", () => {
  updateCartDisplay();
  cartModal.style.display = "flex";
});
document
  .getElementById("closeCartModal")
  .addEventListener("click", () => (cartModal.style.display = "none"));

function updateCartDisplay() {
  const container = document.getElementById("cartItemsContainer");
  const summary = document.getElementById("cartSummary");
  const totalSpan = document.getElementById("totalCartPrice");

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align: center; color: #999;">មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ</p>`;
    summary.style.display = "none";
    return;
  }

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const itemEl = document.createElement("div");
    itemEl.classList.add("cart-item");
    itemEl.innerHTML = `
      <img src="${item.img}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-detail">ទំហំ: ${item.size} | ចំនួន: ${item.qty}</div>
        <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
      </div>
    `;
    container.appendChild(itemEl);
  });

  totalSpan.innerText = `$${total.toFixed(2)}`;
  summary.style.display = "block";
}

/* =======================================================
   ៥. មុខងារ SEARCH និងការបង្ហាញ ICON ពេលរកមិនឃើញ
   ======================================================= */
const searchInput = document.getElementById("searchInput");
const noDataSection = document.getElementById("noData");

searchInput.addEventListener("keyup", function () {
  const input = this.value.toLowerCase();
  const productCards = document.querySelectorAll(".product-card");
  let foundCount = 0;

  productCards.forEach((card) => {
    const title = card.querySelector(".product-title").innerText.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "flex";
      foundCount++;
    } else {
      card.style.display = "none";
    }
  });

  if (foundCount === 0) noDataSection.style.display = "flex";
  else noDataSection.style.display = "none";
});

/* =======================================================
   ៦. ប្រព័ន្ធបន្ថែមទំនិញថ្មីពី Admin (Modal)
   ======================================================= */
const productModal = document.getElementById("productModal");
document
  .getElementById("openModalBtn")
  .addEventListener("click", () => (productModal.style.display = "flex"));
document
  .getElementById("closeModalBtn")
  .addEventListener("click", () => (productModal.style.display = "none"));

document.getElementById("saveProductBtn").addEventListener("click", () => {
  const name = document.getElementById("pName").value;
  const price = document.getElementById("pPrice").value;
  const imgUrl = document.getElementById("pImg").value;

  if (name === "" || price === "") {
    alert("សូមបំពេញឈ្មោះ និងតម្លៃទំនិញ!");
    return;
  }

  const finalImg =
    imgUrl !== ""
      ? imgUrl
      : "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=400";
  const productGrid = document.getElementById("productGrid");

  const newCard = document.createElement("div");
  newCard.classList.add("product-card");
  newCard.innerHTML = `
    <img src="${finalImg}" alt="${name}" class="product-img">
    <div class="product-info">
      <div class="product-title">${name}</div>
      <div class="product-price">$${parseFloat(price).toFixed(2)}</div>
      <div class="btn-group">
        <button class="btn btn-cart add-to-cart-btn" data-name="${name}">ដាក់កន្ត្រក</button>
        <button class="btn btn-buy" data-name="${name}">ទិញ</button>
      </div>
    </div>
  `;

  productGrid.prepend(newCard);
  productModal.style.display = "none";
  alert("បន្ថែមទំនិញបានជោគជ័យ!");
});

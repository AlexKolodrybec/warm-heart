// =========================================================
// 1. DATA (Дані товарів)
// =========================================================
const products = [
  {
    img: "./images/shop/1.png",
    title: "Ingrun",
    text: "Wool is stain resistant. This wear-resistant material perfectly retains heat. You can wrap yourself up comfortably lying on the couch.",
    size: "150x200 cm",
    price: "€135",
    color: "beige",
    material: "wool",
  },
  {
    img: "./images/shop/2.png",
    title: "Mialotta",
    text: "Soft, pleasant to the touch chenille fabric. Polyester is used in the composition of the fabric, along with other materials.",
    size: "130x170 cm",
    price: "€140",
    color: "orange",
    material: "chenille (polyester)",
  },
  {
    img: "./images/shop/3.png",
    title: "Vivianna",
    text: "An acrylic blanket is just as soft, warm and cozy as a wool blanket. At the same time, it is very easy to care for.",
    size: "120x180 cm",
    price: "€175",
    color: "cappuccino",
    material: "acrylic",
  },
  {
    img: "./images/shop/4.png",
    title: "Dagnhild",
    text: "You can wrap yourself up comfortably lying on the couch or throw it over yourself when it's cool.",
    size: "150x200 cm",
    price: "€150",
    color: "yellow-beige",
    material: "blend",
  },
  {
    img: "./images/shop/5.png",
    title: "Evali",
    text: "Classic cotton blend throw. Breathable and lightweight, perfect for summer evenings on the terrace.",
    size: "130x170 cm",
    price: "€90",
    color: "light-grey",
    material: "cotton blend",
  },
  {
    img: "./images/shop/6.png",
    title: "Kersti",
    text: "Luxurious merino wool throw. Extremely soft to the touch and hypoallergenic, suitable for sensitive skin.",
    size: "150x200 cm",
    price: "€175",
    color: "charcoal",
    material: "merino wool",
  },
  {
    img: "./images/shop/7.png",
    title: "Helgun",
    text: "Thick knitted blanket with a chunky texture. Adds a rustic charm to your living room decor.",
    size: "150x200 cm",
    price: "€135",
    color: "navy-blue",
    material: "knitted",
  },
  {
    img: "./images/shop/8.png",
    title: "Dagshild",
    text: "Fleece throw with anti-pilling treatment. Durable and easy to wash, great for everyday use.",
    size: "150x200 cm",
    price: "€150",
    color: "forest-green",
    material: "fleece",
  },
  {
    img: "./images/shop/9.png",
    title: "Vektrage",
    text: "Lightweight patterned throw. The geometric design adds a modern touch to any minimalist interior.",
    size: "130x170 cm",
    price: "€90",
    color: "white-black",
    material: "lightweight fabric",
  },
  {
    img: "./images/shop/10.png",
    title: "Dahldran",
    text: "Heavyweight winter blanket. Double-layered for extra warmth during the coldest nights.",
    size: "150x200 cm",
    price: "€170",
    color: "burgundy",
    material: "heavyweight fabric",
  },
  {
    img: "./images/shop/11.png",
    title: "Ingalotta",
    text: "Soft velvet texture throw. Adds a touch of elegance and luxury to your bedroom styling.",
    size: "130x170 cm",
    price: "€120",
    color: "dusty-pink",
    material: "velvet texture",
  },
  {
    img: "./images/shop/12.png",
    title: "Ylvali",
    text: "Ecological cotton throw made from recycled materials. Sustainable choice for your home.",
    size: "130x170 cm",
    price: "€110",
    color: "olive",
    material: "recycled cotton",
  },
  {
    img: "./images/shop/12.png",
    title: "Bergrun",
    text: "Traditional checkered pattern blanket. A timeless design that never goes out of style.",
    size: "150x170 cm",
    price: "€95",
    color: "red-check",
    material: "checkered pattern fabric",
  },
  {
    img: "./images/shop/11.png",
    title: "Solveig",
    text: "Silky smooth bamboo fiber throw. Naturally cooling and perfect for warmer climates.",
    size: "150x200 cm",
    price: "€155",
    color: "cream",
    material: "bamboo fiber",
  },
  {
    img: "./images/shop/10.png",
    title: "Astrid",
    text: "Hand-woven textured blanket. Each piece is unique and brings artisanal quality to your home.",
    size: "180x170 cm",
    price: "€105",
    color: "mustard",
    material: "hand-woven fabric",
  },
  {
    img: "./images/shop/9.png",
    title: "Freya",
    text: "Faux fur throw for ultimate luxury. Incredibly soft and fluffy, perfect for snuggling.",
    size: "120x180 cm",
    price: "€185",
    color: "snow-white",
    material: "faux fur",
  },
  {
    img: "./images/shop/8.png",
    title: "Sigrid",
    text: "Light pastel colored throw. Soft texture matches perfectly with bright Scandinavian interiors.",
    size: "150x170 cm",
    price: "€100",
    color: "mint",
    material: "soft texture fabric",
  },
  {
    img: "./images/shop/7.png",
    title: "Thyra",
    text: "Durable outdoor blanket. Water-resistant backing makes it perfect for picnics and camping.",
    size: "150x200 cm",
    price: "€165",
    color: "dark-grey",
    material: "outdoor fabric (water-resistant)",
  },
  {
    img: "./images/shop/6.png",
    title: "Eira",
    text: "Quilted patchwork blanket. A cozy addition that brings warmth and a homey feel.",
    size: "150x200 cm",
    price: "€155",
    color: "multicolor",
    material: "quilted patchwork",
  },
  {
    img: "./images/shop/5.png",
    title: "Torvi",
    text: "Cashmere blend throw. The ultimate in softness and luxury for your living space.",
    size: "180x170 cm",
    price: "€105",
    color: "sand",
    material: "cashmere blend",
  },
  {
    img: "./images/shop/4.png",
    title: "Gunhild",
    text: "Waffle weave cotton blanket. Provides great texture and breathability.",
    size: "120x180 cm",
    price: "€185",
    color: "teal",
    material: "waffle weave cotton",
  },
  {
    img: "./images/shop/3.png",
    title: "Runa",
    text: "Bohemian style throw with tassels. Adds a fun and relaxed vibe to any room.",
    size: "150x170 cm",
    price: "€100",
    color: "terracotta",
    material: "bohemian style with tassels",
  },
  {
    img: "./images/shop/2.png",
    title: "Siv",
    text: "Double-sided fleece blanket. Two colors in one for versatile styling options.",
    size: "150x200 cm",
    price: "€165",
    color: "grey-blue",
    material: "double-sided fleece",
  },
  {
    img: "./images/shop/1.png",
    title: "Nora",
    text: "Classic wool throw with fringed edges. Warm, durable and always in style.",
    size: "150x200 cm",
    price: "€165",
    color: "brown",
    material: "classic wool with fringe",
  },
];

// =========================================================
// 2. CONFIG & DOM ELEMENTS
// =========================================================
const grid = document.getElementById("productsGrid");
const prevButton = document.querySelector(".shop__button-prev");
const nextButton = document.querySelector(".shop__button-next");
const pageNumbersContainer = document.querySelector(".shop__page-numbers");
const filterButtons = document.querySelectorAll(".filters__selected__item");
const shopGridContainer = document.querySelector(".shop__grid");

let currentPage = 1;

// =========================================================
// 3. HELPER FUNCTIONS
// =========================================================

// Визначаємо кількість елементів на сторінку
function getItemsPerPage() {
  if (grid.classList.contains("is-active")) {
    return 4; // Режим списку
  } else {
    return 12; // Режим сітки
  }
}

// Рахуємо загальну кількість сторінок
function getTotalPages() {
  return Math.ceil(products.length / getItemsPerPage());
}

// =========================================================
// 4. RENDER FUNCTION
// =========================================================
function renderProducts() {
  if (!grid) return;

  grid.innerHTML = "";

  // Перевірка активного класу для збереження стилів при пагінації
  const isActive = grid.classList.contains("is-active") ? "is-active" : "";

  const limit = getItemsPerPage();
  const start = (currentPage - 1) * limit;
  const end = start + limit;
  const items = products.slice(start, end);

  items.forEach((product) => {
    grid.innerHTML += `
      <div class="shop__card ${isActive}">
        <div class="shop__image-wrapper ${isActive}">
          <img src="${product.img}" alt="${product.title}" class="shop__image ${isActive}" />
        </div>
        <div class="shop__body ${isActive}">
          <div class="shop__info ${isActive}">
            <h6 class="shop__name ${isActive}">${product.title}</h6>
            <p class="shop__text ${isActive}">${product.text}</p>
          </div>
          
          <div class="shop__details ${isActive}">
            <p class="shop__dims ${isActive}">${product.size}</p>
            <p class="shop__price">${product.price}</p>
          </div>

          <div class="shop__details-list ${isActive}">
            <p class="shop__dims">Size: <span style="font-weight: 700;">${product.size}</span></p>
            <p class="shop__color">Color: <span style="font-weight: 700;">${product.color}</span></p>
          </div>

          <a href="#" class="shop__btn button ${isActive}">Add to cart</a>
        </div>
      </div>
    `;
  });

  updatePagination();
}

// =========================================================
// 5. PAGINATION LOGIC
// =========================================================

function updatePagination() {
  if (!prevButton || !nextButton || !pageNumbersContainer) return;

  const totalPages = getTotalPages();

  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages || totalPages === 0;

  pageNumbersContainer.innerHTML = "";

  if (totalPages === 0) return;

  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  // Перша сторінка
  if (startPage > 1) {
    addPageButton(1);
    if (startPage > 2) addEllipsis();
  }

  // Основні сторінки
  for (let i = startPage; i <= endPage; i++) {
    addPageButton(i);
  }

  // Остання сторінка
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) addEllipsis();
    addPageButton(totalPages);
  }
}

function addPageButton(pageNum) {
  const button = document.createElement("button");
  button.className = "shop__page-number";
  button.textContent = pageNum;

  if (pageNum === currentPage) {
    button.classList.add("shop__page-number--active");
  }

  button.addEventListener("click", () => showPage(pageNum));
  pageNumbersContainer.appendChild(button);
}

function addEllipsis() {
  const ellipsis = document.createElement("button");
  ellipsis.className = "shop__page-number shop__page-number--ellipsis";
  ellipsis.textContent = "...";
  ellipsis.disabled = true;
  pageNumbersContainer.appendChild(ellipsis);
}

function showPage(page) {
  currentPage = page;
  renderProducts();

  const productsSection = document.querySelector(".shop");
  if (productsSection) {
    const offset = 100;
    const elementPosition = productsSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
}

// =========================================================
// 6. EVENT LISTENERS
// =========================================================

if (prevButton) {
  prevButton.addEventListener("click", () => {
    if (currentPage > 1) showPage(currentPage - 1);
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    const totalPages = getTotalPages();
    if (currentPage < totalPages) showPage(currentPage + 1);
  });
}

// === ЛОГІКА ПЕРЕМИКАННЯ (GRID / LIST) ===

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    // 1. Візуально перемикаємо кнопки
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    this.classList.add("is-active");

    // 2. Список класів внутрішніх елементів
    const selectors = [
      ".shop__card",
      ".shop__image-wrapper",
      ".shop__image",
      ".shop__body",
      ".shop__info",
      ".shop__name",
      ".shop__text",
      ".shop__details",
      ".shop__dims",
      ".shop__details-list",
      ".shop__btn",
    ];
    const selectorString = selectors.join(", ");

    // 3. Логіка зміни вигляду
    if (this.classList.contains("filters__selected-list")) {
      // --- УВІМКНУТИ СПИСОК ---
      if (grid) grid.classList.add("is-active");
      if (shopGridContainer) shopGridContainer.classList.add("is-active");

      // Додаємо is-active всім внутрішнім елементам
      const elementsToActivate = grid.querySelectorAll(selectorString);
      elementsToActivate.forEach((el) => el.classList.add("is-active"));
    } else {
      // --- УВІМКНУТИ СІТКУ ---
      if (grid) grid.classList.remove("is-active");
      if (shopGridContainer) shopGridContainer.classList.remove("is-active");

      // Прибираємо is-active у всіх внутрішніх елементів
      const elementsToDeactivate = grid.querySelectorAll(selectorString);
      elementsToDeactivate.forEach((el) => el.classList.remove("is-active"));
    }

    // 4. Скидаємо сторінку на 1-шу і оновлюємо (змінюється limit)
    currentPage = 1;
    renderProducts();
  });
});

// =========================================================
// 7. PRODUCTS AMOUNT ()
// =========================================================

// 1. Знаходимо елемент на сторінці (використовуємо ID або клас)
const displayElement = document.querySelector(".products-amount");

// 2. Записуємо довжину масиву як текст всередину елемента
displayElement.textContent = products.length + " products";

// =========================================================
// 8. INITIALIZATION (ЗАПУСК)
// =========================================================
if (grid) {
  // А. Примусово ставимо режим СІТКИ (Grid) на старті
  grid.classList.remove("is-active");
  if (shopGridContainer) shopGridContainer.classList.remove("is-active");

  // Б. Скидаємо кнопки: активна тільки Grid
  const btnGrid = document.querySelector(".filters__selected-grid");
  const btnList = document.querySelector(".filters__selected-list");

  if (filterButtons.length) {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    if (btnGrid) btnGrid.classList.add("is-active");
  }

  // В. Рендеримо товари
  currentPage = 1;
  renderProducts();
}
// items.forEach(product => {
//   grid.innerHTML += `
//     <div class="shop__card is-active">
//       <div class="shop__image-wrapper is-active">
//         <img src="${product.img}" alt="${product.title}" class="shop__image is-active" />
//       </div>
//       <div class="shop__body is-active">
//         <div class="shop__info is-active">
//           <h6 class="shop__name is-active">${product.title}</h6>
//           <p class="shop__text is-active">${product.text}</p>
//         </div>
//         <div class="shop__details is-active">
//           <p class="shop__dims is-active">${product.size}</p>
//           <p class="shop__price">${product.price}</p>
//         </div>
//         <div class="shop__details-list is-active">
//           <p class="shop__dims">${product.size}</p>
//           <p class="shop__color">${product.title}</p>
//         </div>
//         <a href="#" class="shop__btn button">Add to cart</a>
//       </div>
//     </div>
//   `;
// });

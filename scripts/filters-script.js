const filters = document.querySelectorAll(".filter");
const selectedArea = document.querySelector(".filters__chips");

// Змінили структуру: тепер це об'єкт, де ключі - це назви фільтрів, а значення - МАСИВИ
// Наприклад: { color: ["beige", "red"], size: ["150x200"] }
let selectedFilters = {};

filters.forEach((filter) => {
  const btn = filter.querySelector(".filter__btn");
  const options = filter.querySelectorAll(".filter__option");
  const filterName = filter.dataset.filter;

  // 1. Відкриття/Закриття меню (Акордеон)
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    filters.forEach((f) => {
      if (f !== filter) f.classList.remove("open");
    });
    filter.classList.toggle("open");
  });

  // 2. Клік по опції (Мульти-вибір)
  options.forEach((option) => {
    option.addEventListener("click", (e) => {
      e.stopPropagation(); // Щоб меню не закривалося при виборі декількох
      const value = option.dataset.value;

      // Ініціалізуємо масив, якщо його ще немає
      if (!selectedFilters[filterName]) {
        selectedFilters[filterName] = [];
      }

      // Перевіряємо, чи вже вибрано це значення
      const index = selectedFilters[filterName].indexOf(value);

      if (index > -1) {
        // Якщо є -> ВИДАЛЯЄМО з масиву
        selectedFilters[filterName].splice(index, 1);
        option.classList.remove("selected"); // Прибираємо галочку візуально
      } else {
        // Якщо немає -> ДОДАЄМО в масив
        selectedFilters[filterName].push(value);
        option.classList.add("selected"); // Ставимо галочку візуально
      }

      // Якщо масив порожній, видаляємо ключ (чистота даних)
      if (selectedFilters[filterName].length === 0) {
        delete selectedFilters[filterName];
      }

      updateChips();
    });
  });
});

// 3. Малюємо чіпи
function updateChips() {
  selectedArea.innerHTML = "";

  // Проходимо по всіх категоріях (Color, Size...)
  Object.entries(selectedFilters).forEach(([key, values]) => {
    // Проходимо по всіх значеннях в категорії (Beige, Red...)
    values.forEach((value) => {
      const chip = document.createElement("div");
      chip.classList.add("filter-chip");

      // Робимо красиву назву категорії
      const label = key.charAt(0).toUpperCase() + key.slice(1);

      chip.innerHTML = `
          <span>${value}</span>
          <button type="button" aria-label="Remove">✕</button>
        `;
      selectedArea.appendChild(chip);

      // Видалення чіпа
      chip.querySelector("button").addEventListener("click", () => {
        removeFilter(key, value);
      });
    });
  });
}

// 4. Функція видалення фільтра (викликається з чіпа)
function removeFilter(key, valueToRemove) {
  // Видаляємо з масиву даних
  if (selectedFilters[key]) {
    const index = selectedFilters[key].indexOf(valueToRemove);
    if (index > -1) {
      selectedFilters[key].splice(index, 1);
    }
    if (selectedFilters[key].length === 0) {
      delete selectedFilters[key];
    }
  }

  // Оновлюємо візуальний стан у випадаючому списку (знімаємо галочку)
  // Знаходимо потрібний фільтр
  const filterContainer = document.querySelector(
    `.filter[data-filter="${key}"]`
  );
  if (filterContainer) {
    // Знаходимо опцію з таким value і прибираємо клас selected
    const option = filterContainer.querySelector(
      `.filter__option[data-value="${valueToRemove}"]`
    );
    if (option) {
      option.classList.remove("selected");
    }
  }

  // Перемальовуємо чіпи
  updateChips();
}

// Закриття при кліку поза
document.addEventListener("click", (e) => {
  if (!e.target.closest(".filter")) {
    filters.forEach((f) => f.classList.remove("open"));
  }
});

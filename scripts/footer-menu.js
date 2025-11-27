document.addEventListener("DOMContentLoaded", () => {
  // Знаходимо всі заголовки колонок у футері
  const footerColumnToggles = document.querySelectorAll(
    ".footer__menu-main-link"
  );

  footerColumnToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      // При кліку додаємо/прибираємо клас _active батьківському елементу
      toggle.parentElement.classList.toggle("_active");
    });
  });
});

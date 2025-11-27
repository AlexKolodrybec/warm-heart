document.addEventListener("DOMContentLoaded", () => {
  // 1. Знаходимо всі елементи
  const openMenuBtn = document.querySelector(".header__hamburger");
  const closeMenuBtn = document.querySelector(".mobile-nav__close");
  const mobileMenu = document.getElementById("mobileNav");
  const backdrop = document.getElementById("mobileMenuBackdrop"); // <--- НОВЕ: Знаходимо оверлей

  // 2. Перевірка (додано backdrop)
  if (!openMenuBtn || !closeMenuBtn || !mobileMenu || !backdrop) {
    console.error(
      "Не вдалося знайти всі елементи мобільного меню або оверлей!"
    );
    return;
  }

  // 3. Функція для відкриття меню
  const openMenu = () => {
    mobileMenu.classList.add("is-open");
    openMenuBtn.classList.add("is-open");
    document.body.classList.add("mobile-nav-open");
    backdrop.classList.add("is-visible"); // <--- НОВЕ: Показуємо оверлей
    openMenuBtn.setAttribute("aria-expanded", "true");
  };

  // 4. Функція для закриття меню
  const closeMenu = () => {
    mobileMenu.classList.remove("is-open");
    openMenuBtn.classList.remove("is-open");
    document.body.classList.remove("mobile-nav-open");
    backdrop.classList.remove("is-visible"); // <--- НОВЕ: Ховаємо оверлей
    openMenuBtn.setAttribute("aria-expanded", "false");
  };

  // 5. Слухачі подій
  openMenuBtn.addEventListener("click", openMenu);
  closeMenuBtn.addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu); // <--- НОВЕ: Закриваємо меню по кліку на оверлей
});

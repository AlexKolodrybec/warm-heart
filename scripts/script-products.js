var swiper = new Swiper(".products-slider__container", {
  loop: true,
  speed: 600,

  slidesPerView: 1,
  spaceBetween: 20,
  centeredSlides: true, 

  pagination: {
    el: ".products-slider__pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".products-slider__button-next",
    prevEl: ".products-slider__button-prev",
  },

  // --- Брейкпоінти ---
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: true, // Центрування для 1 слайда
    },

    440: {
      slidesPerView: 2,
      spaceBetween: 20,
      centeredSlides: false, // ВИМИКАЄМО центрування для 2 слайдів
    },

    728: {
      slidesPerView: 3,
      spaceBetween: 20,
      centeredSlides: false, // ВИМИКАЄМО центрування для 2 слайдів
    },

    960: {
      slidesPerView: 3,
      spaceBetween: 30,
      centeredSlides: true, // ВМИКАЄМО центрування для 3 слайдів
    },
  },
});





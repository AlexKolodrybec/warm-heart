var swiper = new Swiper(".promo__swiper", {
  direction: "horizontal",
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    440: {
      direction: "vertical",
    },
  },
});

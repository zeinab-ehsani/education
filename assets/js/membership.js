const studentsSwiper = new Swiper('.students-swiper', {
  slidesPerView: 1,
  spaceBetween: 16,
  navigation: {
    prevEl: '.students-prev',
    nextEl: '.students-next',
  },
  breakpoints: {
    768:  { slidesPerView: 2, spaceBetween: 20 },
    1024: { slidesPerView: 3, spaceBetween: 20 },
    1280: { slidesPerView: 4, spaceBetween: 24 },
  },
});
/**
 * Hero carousel (Swiper) — play/pause control.
 * Play  = enable loop     Pause = disable loop (static carousel)
 */
const playBtn = document.querySelector(".play");
const pauseBtn = document.querySelector(".pause");

const CAROUSEL_OPTIONS = (loop) => ({
  loop,
  speed: 400,
  slidesPerView: 0.98,
  pagination: { el: ".swiper-pagination", clickable: true },
  autoplay: { delay: 3000, disableOnInteraction: false },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  scrollbar: { el: ".swiper-scrollbar" },
});

let swiper = new Swiper(".swiper", CAROUSEL_OPTIONS(true));

playBtn.style.display = "none";

pauseBtn.addEventListener("click", () => {
  swiper.destroy(true, true);
  swiper = new Swiper(".swiper", CAROUSEL_OPTIONS(false));
  playBtn.style.display = "block";
  pauseBtn.style.display = "none";
});

playBtn.addEventListener("click", () => {
  swiper.destroy(true, true);
  swiper = new Swiper(".swiper", CAROUSEL_OPTIONS(true));
  playBtn.style.display = "none";
  pauseBtn.style.display = "block";
});

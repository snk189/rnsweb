const composition = document.querySelector(".composition");
const stack = document.querySelector(".gallery__stack");
const slides = Array.from(stack.querySelectorAll(".gallery__picture"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const openingHold = 2000;
const firstPeelDelay = 3200;
const pictureInterval = 3000;
let currentSlide = 0;

function showNextPicture() {
  if (reducedMotion.matches) return;

  const outgoing = slides[currentSlide];
  currentSlide = (currentSlide + 1) % slides.length;
  const incoming = slides[currentSlide];

  outgoing.classList.replace("is-current", "is-peeling");
  incoming.classList.add("is-current");

  outgoing.addEventListener("animationend", () => {
    outgoing.classList.remove("is-peeling");
  }, { once: true });
}

if (!reducedMotion.matches) {
  composition.classList.add("is-opening");
  window.setTimeout(() => {
    composition.classList.remove("is-opening");
  }, openingHold);
  window.setTimeout(() => {
    showNextPicture();
    window.setInterval(showNextPicture, pictureInterval);
  }, firstPeelDelay);
}

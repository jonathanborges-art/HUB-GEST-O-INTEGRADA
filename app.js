const slides = [...document.querySelectorAll(".hero-slides img")];
const prev = document.querySelector("[data-hero-prev]");
const next = document.querySelector("[data-hero-next]");
const form = document.querySelector(".lead-form");
let activeSlide = 0;
let autoplay;

function showSlide(index) {
  if (!slides.length) return;
  slides[activeSlide].classList.remove("active");
  activeSlide = (index + slides.length) % slides.length;
  slides[activeSlide].classList.add("active");
}

function restartAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(() => showSlide(activeSlide + 1), 5200);
}

prev?.addEventListener("click", () => {
  showSlide(activeSlide - 1);
  restartAutoplay();
});

next?.addEventListener("click", () => {
  showSlide(activeSlide + 1);
  restartAutoplay();
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = "Recebido. A HUB entra em contato.";
  button.disabled = true;
});

restartAutoplay();

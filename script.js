const menuIcon = document.querySelector("#menu-icon");
const navLinks = document.querySelector(".nav-links");

if (menuIcon && navLinks) {
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  window.addEventListener("scroll", () => {
    navLinks.classList.remove("active");
  });
}

const typedElement = document.querySelector(".multiple-text");

if (typedElement) {
  new Typed(typedElement, {
    strings: [
      "Freelancer",
      "Accountant",
      "Investor & Trader",
      "Digital Marketer",
    ],
    typeSpeed: 60,
    backSpeed: 60,
    backDelay: 1000,
    loop: true,
  });
}

let currentSlide = 0;
const slides = document.querySelectorAll(".slideshow .slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

setInterval(nextSlide, 5000);

document.addEventListener("DOMContentLoaded", () => {
  showSlide(currentSlide);
});

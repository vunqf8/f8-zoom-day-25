const slides = document.querySelector(".slider");
const slideItems = document.querySelectorAll(".slideshow-item");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 1;
let totalSlides = slideItems.length;
const slideWidth = slideItems[0].clientWidth;

const firstClone = slideItems[0].cloneNode(true);
const lastClone = slideItems[totalSlides - 1].cloneNode(true);

firstClone.id = "first-clone";
lastClone.id = "last-clone";

// Gắn vào DOM
slides.appendChild(firstClone);
slides.insertBefore(lastClone, slides.firstChild);

// All slide  (sau khi clone).
const allSlides = document.querySelectorAll(".slideshow-item");

slides.style.transform = `translateX(-${slideWidth * currentIndex}px)`;

for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add(".active");
  dot.addEventListener("click", () => goToSlice(i + 1));
  dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll(".dots span");
console.log(dots);

function updateDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex - 1);
  });
}

function goToSlice(index) {
  currentIndex = index;
  slides.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
  slides.style.transition = "transform 0.4s ease-in-out";
  updateDots();
}

nextBtn.addEventListener("click", () => {
  if (currentIndex >= allSlides.length - 1) return;
  currentIndex++;

  goToSlice(currentIndex);
});

prevBtn.addEventListener("click", () => {
  if (currentIndex <= 0) return;
  currentIndex--;
  goToSlice(currentIndex);
});

// Reset khi đến clone
slides.addEventListener("transitionend", () => {
  if (allSlides[currentIndex].id === "first-clone") {
    slides.style.transition = "none";
    currentIndex = 1;
    slides.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
  }

  if (allSlides[currentIndex].id === "last-clone") {
    slides.style.transition = "none";
    currentIndex = totalSlides;
    slides.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
  }

  updateDots();
});

let autoPlay = setInterval(() => nextBtn.click(), 3000);

document.querySelector(".container").addEventListener("mouseenter", () => {
  clearInterval(autoPlay);
});
document.querySelector(".container").addEventListener("mouseleave", () => {
  autoPlay = setInterval(() => nextBtn.click(), 3000);
});

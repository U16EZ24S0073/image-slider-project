let slides = document.querySelectorAll(".slide");
let nextBtn = document.querySelector(".next");
let prevBtn = document.querySelector(".prev");
let dotsContainer = document.querySelector(".dots");

let index = 0;
let interval;

// Create dots
slides.forEach((_, i) => {
    let dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
        index = i;
        showSlide();
    });
    dotsContainer.appendChild(dot);
});

let dots = document.querySelectorAll(".dot");

// Show slide
function showSlide() {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

// Next
nextBtn.onclick = () => {
    index = (index + 1) % slides.length;
    showSlide();
};

// Previous
prevBtn.onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide();
};

// Auto slide
function startAutoSlide() {
    interval = setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide();
    }, 3000);
}

// Pause on hover
document.querySelector(".slider").addEventListener("mouseover", () => {
    clearInterval(interval);
});

document.querySelector(".slider").addEventListener("mouseout", () => {
    startAutoSlide();
});

// Start
startAutoSlide();
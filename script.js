const starsContainer = document.querySelector(".stars");

function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * window.innerWidth + "px";
  star.style.animationDuration = (4 + Math.random() * 6) + "s";
  star.style.opacity = Math.random();
  star.style.width = 1 + Math.random() * 2 + "px";
  star.style.height = star.style.width;
  starsContainer.appendChild(star);
  setTimeout(() => star.remove(), 10000);
}

setInterval(createStar, 120);

/* Animación al hacer scroll de PDFs */
const pdfButtons = document.querySelectorAll(".pdf-btn");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;
  pdfButtons.forEach(btn => {
    const boxTop = btn.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      btn.classList.add("show");
    }
  });
});

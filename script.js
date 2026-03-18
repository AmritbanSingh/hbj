
function openCard() {
  document.querySelector(".card").classList.toggle("open");
}

function createHeart() {
  const container = document.querySelector(".heart-background");
  if (!container) return;

  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "❤️";

  const size = 12 + Math.random() * 20; // px
  const left = Math.random() * 100;
  const duration = 1.2 + Math.random() * 0.6;

  heart.style.left = `${left}%`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;

  container.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}

function startHeartPop() {
  createHeart();
  setInterval(createHeart, 700);
}

// Start the background hearts when the page is loaded.
document.addEventListener("DOMContentLoaded", () => {
  startHeartPop();
});


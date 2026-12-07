const PHONE = "2348169852873";

// Mobile menu
const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "✕" : "☰";
}
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

// Match the player to the video's shape (wide or vertical)
const video = document.querySelector(".video");
const fitVideo = () => {
  const w = video.videoWidth, h = video.videoHeight;
  if (!w || !h) return;
  video.style.aspectRatio = `${w} / ${h}`;
  video.style.maxWidth = `min(100%, ${Math.round(520 * w / h)}px)`; // never taller than about 520px
};
video.addEventListener("loadedmetadata", fitVideo);
if (video.readyState >= 1) fitVideo();

// Reveal cards on scroll
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// Sign-up form opens WhatsApp
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const goal = document.getElementById("goal").value;
  if (!name) return document.getElementById("name").focus();
  const text = `Hello, my name is ${name}. I want to join the AI Video Course (₦2,000). My main goal: ${goal}.`;
  window.location.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
const words = ["Computer Science Girlie", "Web Developer", "Problem Solver", "Data Analyst", "Strong Independent Woman"];
const typedEl = document.getElementById("typed");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = words[wordIndex];
  typedEl.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
  } else if (deleting && charIndex > 0) {
    charIndex--;
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, 1200); 
    return;
  }
  setTimeout(typeEffect, deleting ? 50 : 100);
}
typeEffect();

const themeToggle = document.getElementById("themeToggle");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeToggle.textContent = dark ? "☀️" : "🌙";
}

try { setTheme(localStorage.getItem("theme") === "dark"); } catch (e) {}

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) {}
});


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));


navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");

    entry.target.querySelectorAll(".skill-fill").forEach(bar => {
      bar.style.width = bar.dataset.level + "%";
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(sec => observer.observe(sec));


const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll(".nav-links a");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) currentId = sec.id;
  });
  links.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
  });

  toTop.classList.toggle("show", window.scrollY > 400);
});

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));


document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});


const stars = document.querySelectorAll("#stars span");
let rating = 0;


function paintStars(n) {
  stars.forEach(s => s.classList.toggle("active", Number(s.dataset.value) <= n));
}

stars.forEach(star => {
  star.addEventListener("mouseover", () => paintStars(Number(star.dataset.value)));
  star.addEventListener("mouseout", () => paintStars(rating));
  star.addEventListener("click", () => {
    rating = Number(star.dataset.value);
    paintStars(rating);
  });
});

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name");
  const message = document.getElementById("message");
  const msg = document.getElementById("formMsg");

  name.classList.remove("error");

  if (name.value.trim() === "" || rating === 0) {
    if (name.value.trim() === "") name.classList.add("error");
    msg.textContent = "Please enter your name and choose a rating.";
    msg.className = "form-msg fail";
    return;
  }

  // إضافة التقييم تحت الفورم
  const review = document.createElement("div");
  review.className = "review";

  const title = document.createElement("strong");
  title.textContent = name.value + " ";
  const starsText = document.createElement("span");
  starsText.className = "review-stars";
  starsText.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
  title.appendChild(starsText);

  const comment = document.createElement("p");
  comment.textContent = message.value;

  review.append(title, comment);
  document.getElementById("reviews").prepend(review);

  msg.textContent = "Thank you for your rating! 💜";
  msg.className = "form-msg success";

  e.target.reset();
  rating = 0;
  paintStars(0);
});


document.getElementById("year").textContent = new Date().getFullYear();

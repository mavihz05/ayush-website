// E-Commerce Guide - Interactive JavaScript

const progressBar = document.getElementById("progress-bar");
const backToTopButton = document.getElementById("back-to-top");
const themeButton = document.getElementById("theme-btn");
const faqItems = document.querySelectorAll(".faq-item");
const glossarySearch = document.getElementById("glossary-search");
const glossaryCards = document.querySelectorAll(".glossary-card");
const sections = document.querySelectorAll(".section-block");
const navLinks = document.querySelectorAll(".toc-list a");

function updateScrollProgress() {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = progress + "%";

  if (backToTopButton) {
    backToTopButton.style.display = scrollTop > 400 ? "flex" : "none";
  }
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (themeButton) {
    const icon = themeButton.querySelector("i");
    if (icon) {
      icon.className = theme === "dark"
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
    }
  }
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark" || savedTheme === "light") {
  setTheme(savedTheme);
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    setTheme(currentTheme === "dark" ? "light" : "dark");
  });
}

faqItems.forEach((item) => {
  const header = item.querySelector(".faq-header");
  const body = item.querySelector(".faq-body");
  if (!header || !body) return;

  header.setAttribute("aria-expanded", "false");

  header.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach((otherItem) => {
      const otherHeader = otherItem.querySelector(".faq-header");
      const otherBody = otherItem.querySelector(".faq-body");

      otherItem.classList.remove("active");
      if (otherBody) otherBody.style.maxHeight = null;
      if (otherHeader) otherHeader.setAttribute("aria-expanded", "false");
    });

    if (!isActive) {
      item.classList.add("active");
      body.style.maxHeight = body.scrollHeight + "px";
      header.setAttribute("aria-expanded", "true");
    }
  });
});

if (glossarySearch) {
  glossarySearch.addEventListener("input", function () {
    const searchText = this.value.trim().toLowerCase();

    glossaryCards.forEach((card) => {
      const cardText = card.textContent.toLowerCase();
      card.style.display = cardText.includes(searchText) ? "" : "none";
    });
  });
}

function updateActiveNavLink() {
  let currentSection = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + currentSection;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });

updateScrollProgress();
updateActiveNavLink();

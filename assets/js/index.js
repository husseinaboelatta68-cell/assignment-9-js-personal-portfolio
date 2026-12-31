const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;

    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});













const themeToggleButton = document.getElementById("theme-toggle-button");

const toggleCircle = document.querySelector(".theme-toggle-circle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

function updateTheme() {
  const isDark = document.documentElement.classList.contains("dark");

  toggleCircle.classList.toggle("move", isDark);

  themeToggleButton.setAttribute("aria-pressed", isDark);

  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Initial state
updateTheme();

// Toggle theme
themeToggleButton.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  updateTheme();
});















const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    const selectedCategory = button.dataset.filter;

    // Filter Projects
    portfolioItems.forEach((item) => {
      const itemCategory = item.dataset.category;

      if (selectedCategory === "all" || selectedCategory === itemCategory) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });

    // Active Button
    filterButtons.forEach((btn) => {
      btn.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50"
      );

      btn.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700"
      );

      btn.setAttribute("aria-pressed", "false");
    });

    // Activate clicked button
    button.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "shadow-lg",
      "shadow-primary/50"
    );

    button.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700"
    );

    button.setAttribute("aria-pressed", "true");

  });
});
















const carousel = document.getElementById("testimonials-carousel");
const prevButton = document.getElementById("prev-testimonial");
const nextButton = document.getElementById("next-testimonial");

const testimonialCards = document.querySelectorAll(".testimonial-card");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;

// Calculate maximum movement
function getMaxIndex() {
  const viewport = carousel.parentElement;
  const cardWidth = testimonialCards[0].offsetWidth;

  return Math.max(
    0,
    Math.ceil((carousel.scrollWidth - viewport.clientWidth) / cardWidth)
  );
}

// Update carousel
function updateCarousel() {
  const cardWidth = testimonialCards[0].offsetWidth;
  const maxIndex = getMaxIndex();

  currentIndex = Math.min(currentIndex, maxIndex);

  const direction = getComputedStyle(carousel).direction;
  const movement = currentIndex * cardWidth;
  const translateValue = direction === "rtl" ? movement : -movement;

  carousel.style.transform = `translateX(${translateValue}px)`;

  // Update indicators
  const activeIndicator = Math.round(
    (currentIndex / Math.max(maxIndex, 1)) * (indicators.length - 1)
  );

  indicators.forEach((indicator, index) => {
    indicator.classList.toggle("bg-accent", index === activeIndicator);
    indicator.classList.toggle("bg-slate-400", index !== activeIndicator);
    indicator.classList.toggle("dark:bg-slate-600", index !== activeIndicator);

    indicator.setAttribute(
      "aria-selected",
      index === activeIndicator ? "true" : "false"
    );
  });
}

// Next button
nextButton.addEventListener("click", () => {
  if (currentIndex < getMaxIndex()) {
    currentIndex++;
    updateCarousel();
  }
});

// Previous button
prevButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
});

// Indicators
indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    const maxIndex = getMaxIndex();

    currentIndex = Math.round(
      (index / Math.max(indicators.length - 1, 1)) * maxIndex
    );

    updateCarousel();
  });
});

// Responsive
window.addEventListener("resize", updateCarousel);

// Initial state
updateCarousel();






















const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");

settingsToggle.addEventListener("click", () => {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.classList.add("translate-x-0");

  settingsToggle.setAttribute("aria-expanded", "true");
  settingsSidebar.setAttribute("aria-hidden", "false");
});

closeSettings.addEventListener("click", () => {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.classList.remove("translate-x-0");

  settingsToggle.setAttribute("aria-expanded", "false");
  settingsSidebar.setAttribute("aria-hidden", "true");
});



















const fontOptions = document.querySelectorAll(".font-option");

// قراءة الخط المحفوظ
let currentFont = localStorage.getItem("selectedFont") || "tajawal";

// تطبيق الخط عند فتح الموقع
document.body.classList.remove(
  "font-alexandria",
  "font-tajawal",
  "font-cairo"
);

document.body.classList.add(`font-${currentFont}`);

// تحديث شكل أزرار الخطوط
fontOptions.forEach((option) => {
  const isActive = option.dataset.font === currentFont;

  option.classList.toggle("active", isActive);
  option.setAttribute("aria-checked", isActive ? "true" : "false");

  option.addEventListener("click", () => {
    const selectedFont = option.dataset.font;

    localStorage.setItem("selectedFont", selectedFont);

    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo"
    );

    document.body.classList.add(`font-${selectedFont}`);

    fontOptions.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-checked", "false");
    });

    option.classList.add("active");
    option.setAttribute("aria-checked", "true");
  });
});




















const themeColorsGrid = document.getElementById("theme-colors-grid");

const themes = [
  { name: "Purple / Blue", value: "purple", primary: "#8b5cf6", accent: "#3b82f6" },
  { name: "Pink / Orange", value: "pink", primary: "#ec4899", accent: "#f97316" },
  { name: "Green / Emerald", value: "green", primary: "#22c55e", accent: "#10b981" },
  { name: "Blue / Cyan", value: "blue", primary: "#3b82f6", accent: "#06b6d4" },
  { name: "Red / Rose", value: "red", primary: "#ef4444", accent: "#f43f5e" },
  { name: "Amber / Orange", value: "amber", primary: "#f59e0b", accent: "#f97316" }
];

let currentTheme = localStorage.getItem("selectedTheme") || "purple";

document.documentElement.setAttribute("data-theme", currentTheme);

function displayThemes() {
  themeColorsGrid.innerHTML = "";

  themes.forEach((theme) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      "w-12 h-12 rounded-xl flex items-center justify-center border-2 border-transparent hover:scale-110 transition-all";

    button.style.background = `linear-gradient(135deg, ${theme.primary} 50%, ${theme.accent} 50%)`;
    button.title = theme.name;
    button.setAttribute("aria-label", theme.name);

    button.addEventListener("click", () => {
      currentTheme = theme.value;
      localStorage.setItem("selectedTheme",currentTheme);

      document.documentElement.setAttribute(
        "data-theme",
        currentTheme
      );

      updateThemeSelection();
    });

    themeColorsGrid.appendChild(button);
  });

  updateThemeSelection();
}

function updateThemeSelection() {
  const buttons = themeColorsGrid.querySelectorAll("button");

  buttons.forEach((button, index) => {
    const isActive = themes[index].value === currentTheme;

    button.innerHTML = isActive
      ? '<i class="fa-solid fa-check text-white text-lg"></i>'
      : "";

    button.classList.toggle("border-slate-900", isActive);
    button.classList.toggle("dark:border-white", isActive);
  });
}

displayThemes();

























const resetSettings = document.getElementById("reset-settings");

resetSettings.addEventListener("click", () => {

  // Reset Theme
  currentTheme = "purple";
  localStorage.setItem("selectedTheme", "purple");

  document.documentElement.setAttribute("data-theme", "purple");

  updateThemeSelection();

  // Reset Font
  currentFont = "tajawal";
  localStorage.setItem("selectedFont", "tajawal");

  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo"
  );

  document.body.classList.add("font-tajawal");

  fontOptions.forEach((button) => {
    const isActive = button.dataset.font === "tajawal";

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-checked", isActive ? "true" : "false");

    document.documentElement.classList.remove("dark");
    localStorage,setItem("theme","light");
    updateTheme();
  });

});
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = navLinks ? navLinks.querySelectorAll("a") : [];
const yearEl = document.getElementById("year");
const themeToggle = document.getElementById("themeToggle");

const THEME_KEY = "portfolio-theme";
const savedTheme = localStorage.getItem(THEME_KEY);

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

const syncThemeButtonText = () => {
  if (!themeToggle) {
    return;
  }
  const isLightTheme = document.body.classList.contains("light-theme");
  themeToggle.setAttribute(
    "aria-label",
    isLightTheme ? "Switch to dark theme" : "Switch to light theme"
  );
};

syncThemeButtonText();

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => navLinks.classList.remove("show"));
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLightTheme = document.body.classList.toggle("light-theme");
    localStorage.setItem(THEME_KEY, isLightTheme ? "light" : "dark");
    syncThemeButtonText();
  });
}

const sections = document.querySelectorAll("main section[id]");
const activateNavLink = (id) => {
  navItems.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("nav-active", href === `#${id}`);
  });
};

if (sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activateNavLink(entry.target.id);
        }
      });
    },
    { root: null, threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
}

const learningsSection = document.getElementById("learnings");
if (learningsSection) {
  const tabButtons = learningsSection.querySelectorAll(".learn-tab");
  const learnPanel = learningsSection.querySelector("#learn-panel-learnings");
  const certPanel = learningsSection.querySelector("#learn-panel-certs");
  const dayCards = learningsSection.querySelectorAll(".day-card");
  const dayDetail = learningsSection.querySelector("#dayDetail");
  const backBtn = learningsSection.querySelector("#dayDetailBack");
  const articles = learningsSection.querySelectorAll("[data-day-content]");

  const closeDayDetail = () => {
    if (dayDetail) {
      dayDetail.hidden = true;
    }
    articles.forEach((article) => {
      article.hidden = true;
    });
  };

  const openDayDetail = (day) => {
    if (!dayDetail) {
      return;
    }
    dayDetail.hidden = false;
    articles.forEach((article) => {
      article.hidden = article.getAttribute("data-day-content") !== day;
    });
    dayDetail.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  tabButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-tab");
      tabButtons.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (key === "certs") {
        learnPanel.hidden = true;
        certPanel.hidden = false;
        closeDayDetail();
      } else {
        certPanel.hidden = true;
        learnPanel.hidden = false;
      }
    });
  });

  dayCards.forEach((card) => {
    card.addEventListener("click", () => {
      const day = card.getAttribute("data-day");
      openDayDetail(day);
    });
  });

  if (backBtn) {
    backBtn.addEventListener("click", closeDayDetail);
  }
}

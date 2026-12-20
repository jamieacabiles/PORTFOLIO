// Mobilmenuen: åbn og luk den eksisterende menu.
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");
const closeButton = document.querySelector(".mobile-close");

function closeMenu() {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}
menuButton.addEventListener("click", function () {
  menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", menu.classList.contains("open"));
});
closeButton.addEventListener("click", function () {
  closeMenu();
  menuButton.focus();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeMenu();
});
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Projektkarrusellen: én aktiv case, med forrige og næste som sidekort.
const slider = document.querySelector(".project-slider");
if (slider) {
  const projects = Array.from(slider.querySelectorAll(".project-card"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const description = document.querySelector(".slide-description");
  let activeProject = 1;

  function showProject(index) {
    activeProject = (index + projects.length) % projects.length;
    const previous = (activeProject + projects.length - 1) % projects.length;
    const next = (activeProject + 1) % projects.length;
    projects.forEach(function (project, i) {
      project.classList.toggle("active", i === activeProject);
      project.querySelector("a").tabIndex = i === activeProject ? 0 : -1;
      project.style.order = i === previous ? 0 : i === activeProject ? 2 : 4;
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === activeProject);
      if (i === activeProject) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    description.textContent = projects[activeProject].dataset.description;
  }
  slider.querySelector(".slide-prev").style.order = 1;
  slider.querySelector(".slide-next").style.order = 3;
  slider.querySelector(".slide-prev").addEventListener("click", function () {
    showProject(activeProject - 1);
  });
  slider.querySelector(".slide-next").addEventListener("click", function () {
    showProject(activeProject + 1);
  });
  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () { showProject(i); });
  });
  projects.forEach(function (project, i) {
    project.addEventListener("click", function () {
      if (i !== activeProject) showProject(i);
    });
  });
  showProject(activeProject);
}

// Uddannelsestidslinjen på desktop. På mobil vises alle kort via CSS.
const educationButtons = document.querySelectorAll("[data-education]");
const educationPanels = document.querySelectorAll("[data-education-panel]");
educationButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    educationButtons.forEach(function (item) {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", active);
    });
    educationPanels.forEach(function (panel) {
      panel.hidden = panel.dataset.educationPanel !== button.dataset.education;
    });
  });
});

// Videovælgeren viser den valgte enhed. Originale video-stillbilleder
// kan erstattes med lokale HTML5-videoer, når videofilerne er tilgængelige.
document.querySelectorAll(".device-viewer").forEach(function (viewer) {
  const buttons = viewer.querySelectorAll("[data-device]");
  const panels = viewer.querySelectorAll("[data-device-panel]");
  function showDevice(device) {
    buttons.forEach(function (button) {
      const active = button.dataset.device === device;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active);
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.devicePanel !== device;
    });
  }
  buttons.forEach(function (button) {
    button.addEventListener("click", function () { showDevice(button.dataset.device); });
  });
  if (window.innerWidth <= 700) showDevice("mobile");
});

// Formularen er kun visuel og sender ikke beskeder.
const contactForm = document.querySelector(".contact-form");
if (contactForm) contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
});

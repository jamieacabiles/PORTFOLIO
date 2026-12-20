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
  if (event.key === "Escape" && menu.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener("click", function (event) {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Projektkarrusellen: én aktiv case, med forrige og næste som sidekort.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileLayout = window.matchMedia("(max-width: 700px)");
const slider = document.querySelector(".project-slider");
if (slider) {
  const projects = Array.from(slider.querySelectorAll(".project-card"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const description = document.querySelector(".slide-description");
  let activeProject = 1;

  function showProject(index) {
    const oldProject = activeProject;
    const oldPositions = projects.map(project => project.getBoundingClientRect());

    activeProject = (index + projects.length) % projects.length;
    const previous = (activeProject + projects.length - 1) % projects.length;

    projects.forEach(function (project, i) {
      project.getAnimations().forEach(animation => animation.cancel());
      project.classList.toggle("active", i === activeProject);
      project.classList.toggle("previous", i === previous);
      project.classList.toggle("next", i !== previous && i !== activeProject);
      project.classList.toggle("off-right", i - activeProject === 2);
      project.classList.toggle("off-left", i - activeProject === -2);
      project.querySelector("a").tabIndex = i === activeProject ? 0 : -1;
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === activeProject);
      if (i === activeProject) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });

    description.textContent = projects[activeProject].dataset.description;

    if (oldProject === activeProject || reducedMotion.matches) return;

    // Tilnærm Figmas Gentle-fjeder med et lille oversving.
    const timing = {
      duration: 1022,
      easing: "linear(0, .1 5%, .32 10%, .55 15%, .74 20%, .88 25%, .97 30%, 1.03 38%, 1.04 43%, 1.02 55%, 1 70%, 1)"
    };

    projects.forEach(function (project, i) {
      const from = oldPositions[i];
      const to = project.getBoundingClientRect();
      const distance = from.left + from.width / 2 - to.left - to.width / 2;
      const scale = `scale(${from.width / to.width}, ${from.height / to.height})`;

      // Ved skift mellem første og sidste ligger desktopkortene på den modsatte side.
      const wrap = Math.abs(activeProject - oldProject) === projects.length - 1;
      const reverse = wrap && !mobileLayout.matches;
      const start = reverse && i === activeProject ? -distance : distance;
      const end = reverse && i === oldProject ? 2 * distance : 0;

      // Det tredje kort må ikke krydse midten, når rækken starter forfra.
      if (i !== oldProject && i !== activeProject && (mobileLayout.matches || wrap)) {
        project.animate([{ opacity: 0 }, { opacity: 1 }], timing);
        return;
      }

      project.animate([
        { transform: `translateX(${start}px) ${scale}` },
        { transform: `translateX(${end}px)` }
      ], timing);
    });
  }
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

// Lad den valgte visning glide ind uden at flytte knapperne.
function slideIn(panel, direction, duration) {
  if (reducedMotion.matches) return;
  panel.animate([
    { transform: "translateX(" + direction * 100 + "%)" },
    { transform: "translateX(0)" }
  ], { duration: duration, easing: "ease-out" });
}

// Uddannelsestidslinjen på desktop. På mobil vises alle kort via CSS.
const educationButtons = document.querySelectorAll("[data-education]");
const educationPanels = Array.from(document.querySelectorAll("[data-education-panel]"));
educationButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const previous = educationPanels.findIndex(panel => !panel.hidden);
    educationButtons.forEach(function (item) {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", active);
    });
    educationPanels.forEach(function (panel) {
      const wasHidden = panel.hidden;
      panel.hidden = panel.dataset.educationPanel !== button.dataset.education;
      if (wasHidden && !panel.hidden) {
        const direction = Number(panel.dataset.educationPanel) > previous ? 1 : -1;
        slideIn(panel, direction, 360);
      }
    });
  });
});

// Videovælgeren viser den valgte enhed.
document.querySelectorAll(".device-viewer").forEach(function (viewer) {
  const buttons = viewer.querySelectorAll("[data-device]");
  const panels = viewer.querySelectorAll("[data-device-panel]");
  function showDevice(device, animate) {
    buttons.forEach(function (button) {
      const active = button.dataset.device === device;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active);
    });
    panels.forEach(function (panel) {
      const wasHidden = panel.hidden;
      panel.hidden = panel.dataset.devicePanel !== device;
      if (animate && wasHidden && !panel.hidden) slideIn(panel, device === "mobile" ? 1 : -1, 300);
    });
  }
  buttons.forEach(function (button) {
    button.addEventListener("click", function () { showDevice(button.dataset.device, true); });
  });
  if (mobileLayout.matches) showDevice("mobile");
  mobileLayout.addEventListener("change", function () {
    showDevice(mobileLayout.matches ? "mobile" : "desktop");
  });
});

// Afspil kun synlige videoer. Behold browserens knapper, hvis automatisk start blokeres.
if ("IntersectionObserver" in window) {
  function playVideo(video) {
    video.play().catch(function (error) {
      if (error.name === "AbortError") return;
      video.controls = true;
      video.parentElement.querySelector(".video-toggle").hidden = true;
      observer.unobserve(video);
    });
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      const video = entry.target;
      if (entry.isIntersecting && !video.userPaused) playVideo(video);
      else video.pause();
    });
  });

  document.querySelectorAll("video.screen").forEach(function (video) {
    // En gennemsigtig knap gør hele skærmen klikbar uden at dække optagelsen.
    const button = document.createElement("button");
    button.type = "button";
    button.className = "screen video-toggle";
    button.setAttribute("aria-label", "Start eller sæt video på pause – " + video.getAttribute("aria-label"));
    video.after(button);
    video.controls = false;
    button.addEventListener("click", function () {
      video.userPaused = !video.paused;
      if (video.paused) playVideo(video);
      else video.pause();
    });
    observer.observe(video);
  });
}

// Formularen er kun visuel og sender ikke beskeder.
const contactForm = document.querySelector(".contact-form");
if (contactForm) contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
});

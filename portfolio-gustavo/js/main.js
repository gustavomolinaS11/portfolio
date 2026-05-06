document.addEventListener("DOMContentLoaded", () => {
  setupTheme();
  setupNavigation();
  setupProfileAvatar();
  updatePlayerLevel();
  window.setInterval(updatePlayerLevel, 60000);
  setupProjectFilters();
  setupProjectModal();
  setupTypewriter();
  setupTerminal();
  setupDashboardClouds();
  setupCopyEmail();
  setupRevealAnimations();
  setupActiveSection();
  renderProjects();
});

function setupTheme() {
  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("gustavo-theme");

  if (savedTheme === "light") {
    document.documentElement.classList.add("light-theme");
  }

  themeButton?.addEventListener("click", () => {
    document.documentElement.classList.toggle("light-theme");
    const currentTheme = document.documentElement.classList.contains("light-theme") ? "light" : "dark";
    localStorage.setItem("gustavo-theme", currentTheme);
  });
}

function setupNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#main-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("open");
      document.body.classList.remove("menu-open");
      navToggle?.setAttribute("aria-expanded", "false");
      navToggle?.setAttribute("aria-label", "Abrir menu");
    });
  });
}

function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function setupProjectModal() {
  const modal = document.querySelector("#project-modal");
  const modalContent = modal?.querySelector(".modal-content");
  const projectGrid = document.querySelector("#project-grid");
  const closeElements = document.querySelectorAll("[data-close-modal]");

  projectGrid?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-id]");

    if (!button) {
      return;
    }

    const project = getProjectById(button.dataset.projectId);

    if (!project) {
      return;
    }

    openProjectModal(project);
    modalContent?.focus();
  });

  closeElements.forEach((element) => {
    element.addEventListener("click", closeProjectModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("open")) {
      closeProjectModal();
    }
  });
}

function openProjectModal(project) {
  const modal = document.querySelector("#project-modal");
  const techList = document.querySelector("#modal-techs");

  document.querySelector("#modal-category").textContent = project.categories.join(" / ");
  document.querySelector("#modal-title").textContent = project.name;
  document.querySelector("#modal-description").textContent = project.description;
  document.querySelector("#modal-problem").textContent = project.problem;
  document.querySelector("#modal-learning").textContent = project.learning;
  document.querySelector("#modal-competencies").textContent = project.competencies;

  techList.innerHTML = "";
  project.technologies.forEach((tech) => {
    const item = document.createElement("li");
    item.textContent = tech;
    techList.appendChild(item);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.querySelector("#project-modal");

  modal?.classList.remove("open");
  modal?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setupProfileAvatar() {
  const avatar = document.querySelector("#octocat-avatar");
  const frame = avatar?.closest(".avatar-frame");

  if (!avatar || !frame) {
    return;
  }

  function showFallback() {
    frame.classList.add("avatar-missing");
  }

  avatar.addEventListener("error", showFallback);

  if (avatar.complete && avatar.naturalWidth === 0) {
    showFallback();
  }
}

function getBirthDate() {
  const profileCard = document.querySelector(".profile-card");
  const birthdate = profileCard?.dataset.birthdate || "2004-11-03";
  const [year, month, day] = birthdate.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function calculateAge(birthDate, today = new Date()) {
  let age = today.getFullYear() - birthDate.getFullYear();
  const birthdayThisYear = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

  if (today < birthdayThisYear) {
    age -= 1;
  }

  return age;
}

function calculateNextBirthday(birthDate, today = new Date()) {
  const birthdayThisYear = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

  if (today < birthdayThisYear) {
    return birthdayThisYear;
  }

  return new Date(today.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate());
}

function calculateLifeXpProgress(birthDate, today = new Date()) {
  const nextBirthday = calculateNextBirthday(birthDate, today);
  const lastBirthday = new Date(nextBirthday.getFullYear() - 1, birthDate.getMonth(), birthDate.getDate());
  const totalCycle = nextBirthday.getTime() - lastBirthday.getTime();
  const elapsed = today.getTime() - lastBirthday.getTime();
  const progress = Math.min(100, Math.max(0, (elapsed / totalCycle) * 100));
  const daysUntilNextLevel = Math.max(0, Math.ceil((nextBirthday.getTime() - today.getTime()) / 86400000));

  return {
    progress,
    daysUntilNextLevel,
    nextBirthday
  };
}

function updatePlayerLevel() {
  const birthDate = getBirthDate();
  const age = calculateAge(birthDate);
  const xp = calculateLifeXpProgress(birthDate);
  const level = document.querySelector("#player-level");
  const xpFill = document.querySelector("#player-xp-fill");
  const xpPercent = document.querySelector("#player-xp-percent");
  const nextLevel = document.querySelector("#player-next-level");
  const roundedProgress = Math.floor(xp.progress);

  if (level) {
    level.textContent = `Lv. ${age}+`;
  }

  if (xpFill) {
    xpFill.style.width = `${xp.progress}%`;
  }

  if (xpPercent) {
    xpPercent.textContent = `${roundedProgress}%`;
  }

  if (nextLevel) {
    nextLevel.textContent = `Próximo nível em ${xp.daysUntilNextLevel} dias`;
  }
}

function setupTypewriter() {
  const container = document.querySelector("[data-typewriter]");
  const panel = container?.closest(".typewriter-panel");
  const cursor = panel?.querySelector(".typewriter-cursor");
  const hasReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alreadyTyped = false; // durante desenvolvimento, sempre anima ao entrar na seção

  if (!container || !panel || !cursor) {
    return;
  }

  const paragraphs = Array.from(container.querySelectorAll("p"))
    .map((paragraph) => paragraph.textContent.trim().replace(/\s+/g, " "));

  if (hasReducedMotion || alreadyTyped || !("IntersectionObserver" in window)) {
    panel.classList.add("typewriter-static");
    return;
  }

  let hasStarted = false;

  function typeParagraph(paragraphIndex = 0) {
    if (paragraphIndex >= paragraphs.length) {
      // sessionStorage.setItem("gustavo-about-typed", "true");
      return;
    }

    const paragraph = document.createElement("p");
    const textNode = document.createTextNode("");
    paragraph.appendChild(textNode);
    paragraph.appendChild(cursor);
    container.appendChild(paragraph);

    const text = paragraphs[paragraphIndex];
    let charIndex = 0;

    function typeNextChar() {
      textNode.nodeValue += text.charAt(charIndex);
      charIndex += 1;

      if (charIndex < text.length) {
        window.setTimeout(typeNextChar, 14);
        return;
      }

      window.setTimeout(() => typeParagraph(paragraphIndex + 1), 210);
    }

    typeNextChar();
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || hasStarted) {
        return;
      }

      hasStarted = true;
      container.innerHTML = "";
      typeParagraph();
      observer.disconnect();
    });
  }, { threshold: 0.28 });

  observer.observe(panel);
}

function setupTerminal() {
  const output = document.querySelector("#terminal-output");
  const logs = [
    "[BOOT] Inicializando Developer Hub...",
    "[INFO] Perfil carregado: Gustavo Salton",
    "[OK] Stack detectada: Python, JavaScript, PHP, MySQL",
    "[OK] Experiência encontrada: automação de processos",
    "[OK] Integração disponível: Jira API, SharePoint, Google Sheets",
    "[OK] Banco de dados conectado: MySQL",
    "[RUN] Processando projetos em destaque...",
    "[OK] Automação de chamados registrada",
    "[OK] Relatórios diários mapeados",
    "[OK] Sistemas internos sincronizados",
    "[INFO] Modo atual: evolução contínua",
    "[SUCCESS] Portfólio pronto para novas oportunidades"
  ];
  const hasReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!output) {
    return;
  }

  const cursor = document.createElement("span");
  cursor.className = "terminal-cursor";
  cursor.textContent = "_";
  output.appendChild(cursor);

  let logIndex = 0;
  let hasStarted = false;

  function writeNextLog() {
    if (logIndex >= logs.length) {
      return;
    }

    output.insertBefore(createTerminalLine(logs[logIndex]), cursor);
    logIndex += 1;
    window.setTimeout(writeNextLog, 520);
  }

  function startTerminal() {
    if (hasStarted) {
      return;
    }

    hasStarted = true;

    if (hasReducedMotion) {
      logs.forEach((log) => output.insertBefore(createTerminalLine(log), cursor));
      return;
    }

    writeNextLog();
  }

  if (!("IntersectionObserver" in window)) {
    startTerminal();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startTerminal();
        observer.disconnect();
      }
    });
  }, { threshold: 0.35 });

  observer.observe(output.closest(".terminal-window"));
}

function setupDashboardClouds() {
  const dashboard = document.querySelector(".dashboard");
  const clouds = document.querySelectorAll(".metric-card");
  const hasReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  if (!dashboard || clouds.length === 0 || hasReducedMotion || isTouchDevice) {
    return;
  }

  function resetClouds() {
    clouds.forEach((cloud) => {
      cloud.style.setProperty("--cloud-x", "0px");
      cloud.style.setProperty("--cloud-y", "0px");
      cloud.style.setProperty("--cloud-scale", "1");
    });
  }

  dashboard.addEventListener("mousemove", (event) => {
    clouds.forEach((cloud) => {
      const rect = cloud.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = centerX - event.clientX;
      const deltaY = centerY - event.clientY;
      const distance = Math.hypot(deltaX, deltaY);
      const influenceRadius = 260;

      if (distance > influenceRadius) {
        cloud.style.setProperty("--cloud-x", "0px");
        cloud.style.setProperty("--cloud-y", "0px");
        cloud.style.setProperty("--cloud-scale", "1");
        return;
      }

      const force = (1 - distance / influenceRadius) ** 1.35;
      const angle = Math.atan2(deltaY, deltaX);
      const offset = 34 * force;
      const x = Math.cos(angle) * offset;
      const y = Math.sin(angle) * offset;

      cloud.style.setProperty("--cloud-x", `${x.toFixed(2)}px`);
      cloud.style.setProperty("--cloud-y", `${y.toFixed(2)}px`);
      cloud.style.setProperty("--cloud-scale", `${(1 + force * 0.025).toFixed(3)}`);
    });
  });

  dashboard.addEventListener("mouseleave", resetClouds);
  window.addEventListener("blur", resetClouds);
}

function createTerminalLine(log) {
  const line = document.createElement("span");
  const status = log.match(/^\[(\w+)\]/)?.[1] || "INFO";
  const statusText = document.createElement("span");
  const message = document.createTextNode(log.replace(/^\[\w+\]\s?/, " "));

  line.className = "terminal-line";
  statusText.className = `terminal-status ${status.toLowerCase()}`;
  statusText.textContent = `[${status}]`;

  line.appendChild(statusText);
  line.appendChild(message);

  return line;
}

function setupCopyEmail() {
  const button = document.querySelector("#copy-email");
  const feedback = document.querySelector("#copy-feedback");

  button?.addEventListener("click", async () => {
    const email = button.dataset.email;

    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = "E-mail copiado para a área de transferência.";
    } catch {
      feedback.textContent = `Copie manualmente: ${email}`;
    }

    window.setTimeout(() => {
      feedback.textContent = "";
    }, 3200);
  });
}

function setupRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealElements.forEach((element) => observer.observe(element));
}

function setupActiveSection() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      navLinks.forEach((link) => link.classList.remove("active"));
      activeLink?.classList.add("active");
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  });

  sections.forEach((section) => observer.observe(section));
}

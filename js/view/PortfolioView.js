/**
 * PortfolioView
 * ------------------------------------------------------------
 * Se charge uniquement de l'affichage : injecte les données du
 * modèle dans le DOM et gère les transitions visuelles entre
 * les pages du "livre".
 * ------------------------------------------------------------
 */
class PortfolioView {
  constructor(model) {
    this.model = model;
    this.pages = Array.from(document.querySelectorAll(".page"));
    this.tocList = document.getElementById("tocList");
    this.progressFill = document.getElementById("progressFill");
    this.pageCurrentEl = document.getElementById("pageCurrent");
    this.pageTotalEl = document.getElementById("pageTotal");
    this.prevBtn = document.getElementById("prevBtn");
    this.nextBtn = document.getElementById("nextBtn");

    this.pageTotalEl.textContent = this.pages.length;
  }

  /* ---------- rendu initial des données ---------- */
  renderAll() {
    this.renderProfile();
    this.renderSocials("socialList");
    this.renderSocials("socialList2");
    this.renderCardMeta();
    this.renderExperiences();
    this.renderServices();
    this.renderSkills();
    this.renderMockups();
    this.renderWip();
    this.renderReadiness();
    this.renderToc();
  }

  renderProfile() {
    const p = this.model.profile;
    [document.getElementById("profilePhoto"), document.getElementById("profilePhoto2")].forEach((el) => {
      if (!el) return;
      if (p.photo) {
        el.style.backgroundImage = `url(${p.photo})`;
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
        el.textContent = "";
      }
    });
  }

  renderSocials(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;

    el.textContent = "";
    this.model.socials.forEach((social) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = social.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = social.label;
      item.appendChild(link);
      el.appendChild(item);
    });
  }

  renderCardMeta() {
    document.getElementById("metaLocation").textContent = this.model.profile.location;
    document.getElementById("metaAvailability").textContent = this.model.profile.availability;
    document.getElementById("visionText").textContent = this.model.profile.vision;
    document.getElementById("mottoText").textContent = `« ${this.model.profile.motto} »`;
  }

  renderExperiences() {
    const grid = document.getElementById("experienceGrid");
    grid.textContent = "";
    this.model.experiences.forEach((e, i) => {
      const article = document.createElement("article");
      article.className = "box";

      const index = document.createElement("p");
      index.className = "box-index";
      index.textContent = String(i + 1).padStart(2, "0");

      const title = document.createElement("h3");
      title.className = "box-title";
      title.textContent = e.title;

      const sub = document.createElement("p");
      sub.className = "box-sub";
      sub.textContent = e.sub;

      const text = document.createElement("p");
      text.className = "box-text";
      text.textContent = e.text;

      article.append(index, title, sub, text);
      grid.appendChild(article);
    });
  }

  renderServices() {
    const grid = document.getElementById("servicesGrid");
    grid.textContent = "";
    this.model.services.forEach((s, i) => {
      const article = document.createElement("article");
      article.className = "box";

      const index = document.createElement("p");
      index.className = "box-index";
      index.textContent = String(i + 1).padStart(2, "0");

      const title = document.createElement("h3");
      title.className = "box-title";
      title.textContent = s.title;

      const text = document.createElement("p");
      text.className = "box-text";
      text.textContent = s.text;

      article.append(index, title, text);
      grid.appendChild(article);
    });
  }

  renderSkills() {
    const grid = document.getElementById("skillsGrid");
    grid.textContent = "";
    this.model.skills.forEach((s) => {
      const article = document.createElement("article");
      article.className = "box skill-box";

      const logo = document.createElement("div");
      logo.className = "skill-logo";
      const icon = document.createElement("i");
      icon.className = s.logo;
      logo.appendChild(icon);

      const name = document.createElement("p");
      name.className = "skill-name";
      name.textContent = s.name;

      const level = document.createElement("p");
      level.className = "skill-level";
      level.textContent = s.level;

      article.append(logo, name, level);
      grid.appendChild(article);
    });
  }

  renderMockups() {
    const grid = document.getElementById("mockupsGrid");
    grid.textContent = "";
    this.model.mockups.forEach((m) => {
      const article = document.createElement("article");
      article.className = "box mockup-box";

      const thumb = document.createElement("div");
      thumb.className = "mockup-thumb";
      thumb.textContent = "Aperçu à venir";

      const body = document.createElement("div");
      body.className = "mockup-body";

      const title = document.createElement("h3");
      title.className = "box-title";
      title.textContent = m.title;

      const text = document.createElement("p");
      text.className = "box-text";
      text.textContent = m.text;

      body.append(title, text);
      article.append(thumb, body);
      grid.appendChild(article);
    });
  }

  renderWip() {
    const list = document.getElementById("wipList");
    list.textContent = "";
    this.model.wip.forEach((w) => {
      const item = document.createElement("div");
      item.className = "wip-item";

      const details = document.createElement("div");
      const title = document.createElement("p");
      title.className = "wip-item-title";
      title.textContent = w.title;
      const sub = document.createElement("p");
      sub.className = "wip-item-sub";
      sub.textContent = w.sub;
      details.append(title, sub);

      const status = document.createElement("div");
      status.style.display = "flex";
      status.style.alignItems = "center";

      const progress = document.createElement("div");
      progress.className = "wip-progress";
      const fill = document.createElement("div");
      fill.className = "wip-progress-fill";
      fill.style.width = `${Number(w.percent) || 0}%`;
      progress.appendChild(fill);

      const percent = document.createElement("span");
      percent.className = "wip-percent";
      percent.textContent = `${w.percent}%`;

      status.append(progress, percent);
      item.append(details, status);
      list.appendChild(item);
    });
  }

  renderReadiness() {
    document.getElementById("readinessText").textContent = this.model.readiness;
  }

  renderToc() {
    const titles = [
      "Couverture",
      "Profil",
      "Expériences",
      "Services",
      "Compétences",
      "Réalisations",
      "En cours",
      "Contact",
      "Carte de visite",
      "Promptitude",
    ];

    this.tocList.replaceChildren();
    titles.forEach((title, index) => {
      const item = document.createElement("li");
      item.dataset.goto = String(index);
      item.textContent = title;
      this.tocList.appendChild(item);
    });
  }

  /* ---------- navigation visuelle ---------- */
  goToPage(index, direction) {
    const current = this.pages.find((p) => p.classList.contains("active"));
    const next = this.pages[index];
    if (!next || next === current) return;

    if (current) {
      current.classList.remove("active");
      current.classList.add(direction === "next" ? "leaving-fwd" : "leaving-back");
      setTimeout(() => {
        current.classList.remove("leaving-fwd", "leaving-back");
      }, 760);
    }

    next.classList.add("active");
    next.scrollTop = 0;

    const pct = ((index + 1) / this.pages.length) * 100;
    this.progressFill.style.width = `${pct}%`;
    this.pageCurrentEl.textContent = index + 1;

    this.prevBtn.disabled = index === 0;
    this.nextBtn.disabled = index === this.pages.length - 1;

    Array.from(this.tocList.children).forEach((li, i) => {
      li.classList.toggle("active", i === index);
    });
  }

  setButtonLoading(btn, isLoading) {
    btn.classList.toggle("is-loading", isLoading);
  }

  setFormFeedback(message, isError) {
    const el = document.getElementById("formFeedback");
    el.textContent = message;
    el.classList.toggle("error", !!isError);
  }
}

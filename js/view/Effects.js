/**
 * PortfolioEffects
 * ------------------------------------------------------------
 * Couche d'animations (View) : intro, fond de particules,
 * inclinaison 3D, cascade, compteurs, confettis.
 * Indépendante du Model et du Controller : elle observe seulement
 * le DOM (classe "active" des pages, message du formulaire).
 * ------------------------------------------------------------
 */
class PortfolioEffects {
  constructor() {
    this.pages = Array.from(document.querySelectorAll(".page"));
    this.quote = document.querySelector(".cover-quote");
    this.quoteText = this.quote ? this.quote.textContent.trim() : "";
    this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.prepare();
    this.intro();
    if (!this.reduced) {
      this.background();
      this.tilt();
      this.magnet();
    }
    this.ripple();
    this.watchPages();
    this.watchForm();
  }

  /* index d'animation (--i) et lettres de la couverture */
  prepare() {
    this.pages.forEach((p) => {
      p.querySelectorAll(".page-inner > *").forEach((el, i) =>
        el.style.setProperty("--i", i),
      );
      p.querySelectorAll(".box, .wip-item, .skill-logo i").forEach((el, i) =>
        el.style.setProperty("--i", i),
      );
    });
    const name = document.querySelector(".cover-name");
    if (name && name.firstChild && name.firstChild.nodeType === 3) {
      const frag = document.createDocumentFragment();
      [...name.firstChild.textContent].forEach((c, k) => {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        s.style.setProperty("--k", k);
        frag.appendChild(s);
      });
      name.replaceChild(frag, name.firstChild);
    }
    const cover = document.querySelector(".cover");
    if (cover && !this.reduced) {
      const orb = document.createElement("div");
      orb.className = "orbit";
      ["html5", "css3", "javascript", "php", "mysql", "python"].forEach(
        (n, k) => {
          const i = document.createElement("i");
          i.className = `devicon-${n}-plain colored`;
          i.style.setProperty("--k", k);
          orb.appendChild(i);
        },
      );
      cover.appendChild(orb);
    }
  }

  /* écran d'intro : anneau + iris */
  intro() {
    const el = document.createElement("div");
    el.id = "intro";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 120 120");
    const circle = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    circle.setAttribute("cx", "60");
    circle.setAttribute("cy", "60");
    circle.setAttribute("r", "52");
    svg.appendChild(circle);
    const n = document.createElement("b");
    n.textContent = "0";
    const message = document.createElement("p");
    message.textContent = "Ouverture du livre…";
    el.append(svg, n, message);
    document.body.appendChild(el);
    const c = circle;
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + Math.random() * 9 + 3);
      n.textContent = Math.floor(v);
      c.style.strokeDashoffset = 327 * (1 - v / 100);
      if (v >= 100) {
        clearInterval(t);
        setTimeout(() => {
          el.classList.add("out");
          setTimeout(() => el.remove(), 1300);
        }, 350);
      }
    }, 100);
  }

  /* fond : réseau de particules qui fuit la souris */
  background() {
    const c = document.createElement("canvas");
    c.id = "fx-bg";
    document.body.prepend(c);
    const x = c.getContext("2d"),
      P = [],
      m = { x: -999, y: -999 };
    let W, H;
    const size = () => {
      W = c.width = innerWidth;
      H = c.height = innerHeight;
      P.length = 0;
      for (let i = 0; i < Math.min(100, (W * H) / 15000); i++)
        P.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: Math.random() - 0.5,
          vy: Math.random() - 0.5,
        });
    };
    size();
    addEventListener("resize", size);
    addEventListener("pointermove", (e) => {
      m.x = e.clientX;
      m.y = e.clientY;
    });
    const loop = () => {
      x.clearRect(0, 0, W, H);
      P.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - m.x,
          dy = p.y - m.y,
          d = Math.hypot(dx, dy) || 1;
        if (d < 150) {
          p.x += (dx / d) * 2.2;
          p.y += (dy / d) * 2.2;
        }
        x.fillStyle = "#6b86ff";
        x.fillRect(p.x, p.y, 2, 2);
        for (let j = i + 1; j < P.length; j++) {
          const q = P[j],
            e = Math.hypot(p.x - q.x, p.y - q.y);
          if (e < 120) {
            x.strokeStyle = `rgba(107,134,255,${(1 - e / 120) * 0.8})`;
            x.beginPath();
            x.moveTo(p.x, p.y);
            x.lineTo(q.x, q.y);
            x.stroke();
          }
        }
      });
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* inclinaison 3D des cartes + reflet */
  tilt() {
    document.addEventListener("pointermove", (e) => {
      const box = e.target.closest(".box");
      document.querySelectorAll(".box.fx-tilt").forEach((o) => {
        if (o !== box) {
          o.style.transform = "";
          o.classList.remove("fx-tilt");
        }
      });
      if (!box) return;
      const r = box.getBoundingClientRect(),
        px = (e.clientX - r.left) / r.width,
        py = (e.clientY - r.top) / r.height;
      box.classList.add("fx-tilt");
      box.style.transform = `perspective(700px) rotateX(${(0.5 - py) * 12}deg) rotateY(${(px - 0.5) * 12}deg) translateY(-4px) scale(1.03)`;
      box.style.setProperty("--gx", px * 100 + "%");
      box.style.setProperty("--gy", py * 100 + "%");
    });
  }

  /* boutons magnétiques */
  magnet() {
    document.addEventListener("pointermove", (e) => {
      const b = e.target.closest(".btn");
      document.querySelectorAll(".btn.fx-mag").forEach((o) => {
        if (o !== b) {
          o.style.transform = "";
          o.classList.remove("fx-mag");
        }
      });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.classList.add("fx-mag");
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
  }

  /* ondulation au clic */
  ripple() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".btn");
      if (!b) return;
      const r = b.getBoundingClientRect(),
        s = document.createElement("span");
      s.className = "fx-rp";
      s.style.left = e.clientX - r.left + "px";
      s.style.top = e.clientY - r.top + "px";
      b.appendChild(s);
      setTimeout(() => s.remove(), 700);
    });
  }

  /* réaction à l'arrivée sur une page */
  watchPages() {
    const obs = new MutationObserver((list) =>
      list.forEach((m) => {
        const p = m.target;
        if (
          p.classList.contains("active") &&
          !(m.oldValue || "").split(" ").includes("active")
        )
          this.onEnter(p);
      }),
    );
    this.pages.forEach((p) =>
      obs.observe(p, {
        attributes: true,
        attributeFilter: ["class"],
        attributeOldValue: true,
      }),
    );
    if (this.pages[0].classList.contains("active")) this.onEnter(this.pages[0]);
  }

  onEnter(page) {
    if (page.id === "page-cover") this.typeQuote();
    page.querySelectorAll(".wip-percent").forEach((el) => {
      const n = parseInt(el.textContent, 10) || 0,
        t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0 - 900) / 1800);
        el.textContent =
          Math.round(n * (k < 0 ? 0 : 1 - Math.pow(1 - k, 3))) + "%";
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  typeQuote() {
    const q = this.quote;
    if (!q || this.reduced) return;
    clearInterval(this._t);
    q.textContent = "";
    q.classList.add("typing");
    let i = 0;
    setTimeout(() => {
      this._t = setInterval(() => {
        q.textContent = this.quoteText.slice(0, ++i);
        if (i >= this.quoteText.length) {
          clearInterval(this._t);
          setTimeout(() => q.classList.remove("typing"), 1500);
        }
      }, 35);
    }, 1400);
  }

  /* confettis quand le message est envoyé */
  watchForm() {
    const fb = document.getElementById("formFeedback");
    if (!fb) return;
    new MutationObserver(() => {
      if (/succès/i.test(fb.textContent) && !fb.classList.contains("error"))
        this.confetti();
    }).observe(fb, { childList: true, characterData: true, subtree: true });
  }

  confetti() {
    if (this.reduced) return;
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;z-index:180;pointer-events:none";
    c.width = innerWidth;
    c.height = innerHeight;
    document.body.appendChild(c);
    const x = c.getContext("2d");
    const P = Array.from({ length: 180 }, () => ({
      x: innerWidth / 2,
      y: innerHeight / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: Math.random() * -17 - 4,
      s: Math.random() * 8 + 4,
      h: Math.random() * 60 + 200,
    }));
    let n = 0;
    const loop = () => {
      x.clearRect(0, 0, c.width, c.height);
      P.forEach((p) => {
        p.vy += 0.4;
        p.x += p.vx;
        p.y += p.vy;
        x.fillStyle = `hsl(${p.h},90%,65%)`;
        x.fillRect(p.x, p.y, p.s, p.s);
      });
      if (++n < 120) requestAnimationFrame(loop);
      else c.remove();
    };
    loop();
  }
}
document.addEventListener("DOMContentLoaded", () => new PortfolioEffects());

/**
 * PortfolioController
 * ------------------------------------------------------------
 * Relie le Model et la View : écoute les interactions utilisateur
 * (navigation, boutons, formulaire) et déclenche les mises à jour.
 * ------------------------------------------------------------
 */
class PortfolioController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.currentIndex = 0;
    this.isAnimating = false;

    this.init();
  }

  init() {
    this.view.renderAll();
    this.view.goToPage(0, "next");

    this.bindBookNav();
    this.bindKeyboardAndSwipe();
    this.bindToc();
    this.bindActionButtons();
    this.bindContactForm();
    this.bindGenericLoaders();
  }

  /* ---------- navigation livre ---------- */
  bindBookNav() {
    document.getElementById("prevBtn").addEventListener("click", (e) => this.go(-1, e.currentTarget));
    document.getElementById("nextBtn").addEventListener("click", (e) => this.go(1, e.currentTarget));

    document.getElementById("openBookBtn").addEventListener("click", (e) => {
      this.runButtonLoader(e.currentTarget, 600, () => this.go(1));
    });
  }

  go(delta, triggerBtn) {
    const total = this.view.pages.length;
    const newIndex = this.currentIndex + delta;
    if (newIndex < 0 || newIndex >= total || this.isAnimating) return;

    const finish = () => {
      this.isAnimating = true;
      this.view.goToPage(newIndex, delta > 0 ? "next" : "back");
      this.currentIndex = newIndex;
      setTimeout(() => (this.isAnimating = false), 760);
    };

    if (triggerBtn) {
      this.runButtonLoader(triggerBtn, 260, finish);
    } else {
      finish();
    }
  }

  bindKeyboardAndSwipe() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") this.go(1);
      if (e.key === "ArrowLeft") this.go(-1);
    });

    let touchStartX = null;
    const book = document.getElementById("book");
    book.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
    book.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 60) this.go(dx < 0 ? 1 : -1);
        touchStartX = null;
      },
      { passive: true }
    );
  }

  bindToc() {
    const toggle = document.getElementById("tocToggle");
    const panel = document.getElementById("tocPanel");
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open");
      panel.classList.toggle("open");
    });

    this.view.tocList.addEventListener("click", (e) => {
      const li = e.target.closest("[data-goto]");
      if (!li) return;
      const idx = parseInt(li.dataset.goto, 10);
      panel.classList.remove("open");
      toggle.classList.remove("open");
      const delta = idx - this.currentIndex;
      if (delta !== 0) this.go(delta);
    });
  }

  /* ---------- boutons d'action (CV, contact) ---------- */
  bindActionButtons() {
    document.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const action = e.currentTarget.dataset.action;
        if (action === "download-cv") {
          this.runButtonLoader(e.currentTarget, 1100, () => {
            const a = document.createElement("a");
            a.href = this.model.cvUrl;
            a.download = "";
            a.click();
          });
        } else if (action === "go-contact") {
          this.runButtonLoader(e.currentTarget, 500, () => {
            const contactIndex = this.view.pages.findIndex((p) => p.id === "page-contact");
            const delta = contactIndex - this.currentIndex;
            if (delta !== 0) this.go(delta);
          });
        } else if (action === "call-phone") {
          this.runButtonLoader(e.currentTarget, 650, () => {
            const rawPhone = String(this.model.profile.phone || "").trim();
            const phone = rawPhone.replace(/[^0-9+]/g, "");
            if (/^\+?[0-9]{6,15}$/.test(phone)) {
              const telLink = document.createElement("a");
              telLink.href = `tel:${phone}`;
              telLink.click();
            } else {
              this.view.setFormFeedback("Numéro de téléphone invalide.", true);
            }
          });
        }
      });
    });
  }

  /* ---------- formulaire de contact ---------- */
  bindContactForm() {
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      const data = new FormData(form);

      this.view.setFormFeedback("", false);
      this.view.setButtonLoading(btn, true);
      btn.disabled = true;

      fetch("php/contact.php", { method: "POST", body: data })
        .then((res) => res.json())
        .then((json) => {
          if (json.success) {
            this.view.setFormFeedback("Message envoyé avec succès. Merci !", false);
            form.reset();
          } else {
            this.view.setFormFeedback(json.message || "Une erreur est survenue.", true);
          }
        })
        .catch(() => {
          this.view.setFormFeedback(
            "Impossible d'envoyer le message pour le moment. Réessayez plus tard.",
            true
          );
        })
        .finally(() => {
          this.view.setButtonLoading(btn, false);
          btn.disabled = false;
        });
    });
  }

  /* ---------- utilitaire : anime le loader d'un bouton ---------- */
  runButtonLoader(btn, duration, callback) {
    this.view.setButtonLoading(btn, true);
    btn.disabled = true;
    setTimeout(() => {
      this.view.setButtonLoading(btn, false);
      btn.disabled = false;
      if (callback) callback();
    }, duration);
  }

  /* ---------- boutons sans action spécifique : petit retour visuel ---------- */
  bindGenericLoaders() {
    document.querySelectorAll(".btn:not([data-action]):not(#prevBtn):not(#nextBtn):not(#openBookBtn)").forEach((btn) => {
      if (btn.closest("#contactForm")) return;
      btn.addEventListener("click", () => this.runButtonLoader(btn, 400));
    });
  }
}

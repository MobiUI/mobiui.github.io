(() => {
  "use strict";

  const root = document.documentElement;
  const nav = document.getElementById("nav");

  /* N12 — the banner retracts on scroll-down, returns on scroll-up. */
  if (nav) {
    let lastY = window.scrollY;
    let queued = false;

    const updateNav = () => {
      const y = window.scrollY;
      if (y < 48) {
        nav.classList.remove("is-compact");
      } else if (y > lastY + 4) {
        nav.classList.add("is-compact");
      } else if (y < lastY - 4) {
        nav.classList.remove("is-compact");
      }
      lastY = y;
      queued = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(updateNav);
        }
      },
      { passive: true },
    );

    const dismiss = document.getElementById("bannerDismiss");
    dismiss?.addEventListener("click", () => {
      root.style.setProperty("--banner-h", "0px");
      nav.classList.add("is-dismissed");
      nav.classList.remove("is-compact");
      dismiss.disabled = true;
    });
  }

  /* Copy any labelled value (package name, email). The label is the feedback; no toast. */
  const writeToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Clipboard unavailable");
  };

  document.querySelectorAll("[data-copy]").forEach((button) => {
    const label = button.querySelector(".copy-btn__label");
    let resetTimer;

    button.addEventListener("click", async () => {
      clearTimeout(resetTimer);
      button.disabled = true;
      button.dataset.state = "loading";
      label.textContent = "Copie…";

      try {
        await writeToClipboard(button.dataset.copy);
        button.dataset.state = "success";
        label.textContent = "Copié";
      } catch {
        button.dataset.state = "error";
        label.textContent = "Échec";
      } finally {
        button.disabled = false;
        resetTimer = window.setTimeout(() => {
          delete button.dataset.state;
          label.textContent = "Copier";
        }, 2200);
      }
    });
  });

  /* The single Hum celebration: one star at the click point, one mark reacting. */
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const character = document.getElementById("character");

  document.querySelectorAll("[data-celebrate]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (reducedMotion.matches) return;

      const rect = link.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;

      const star = document.createElement("span");
      star.className = "star-burst";
      star.setAttribute("aria-hidden", "true");
      star.style.left = `${x}px`;
      star.style.top = `${y}px`;
      document.body.appendChild(star);
      star.addEventListener("animationend", () => star.remove(), { once: true });

      if (character) {
        character.classList.remove("is-celebrating");
        void character.offsetWidth;
        character.classList.add("is-celebrating");
        window.setTimeout(() => character.classList.remove("is-celebrating"), 500);
      }
    });
  });
})();

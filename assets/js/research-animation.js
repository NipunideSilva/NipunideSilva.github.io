(() => {
  "use strict";

  document.querySelectorAll("[data-research-animation]").forEach((figure) => {
    if (figure.dataset.animationReady) return;
    const link = figure.querySelector("[data-animation-link]");
    const poster = figure.querySelector("[data-animation-poster]");
    const controls = figure.querySelector("[data-animation-controls]");
    const toggle = figure.querySelector("[data-animation-toggle]");
    const status = figure.querySelector("[data-animation-status]");

    // Static content is the default, including when JavaScript or media queries are unavailable.
    if (!link || !poster || !controls || !toggle || !status || typeof window.matchMedia !== "function") return;
    figure.dataset.animationReady = "true";

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const playLabel = `Play animation (${figure.dataset.animationSize})`;
    let generation = 0;
    let pending = null;
    let playing = null;

    const showStatic = (message = "") => {
      generation += 1;
      if (pending) pending.removeAttribute("src");
      if (playing) playing.removeAttribute("src");
      pending = null;
      playing = null;
      link.replaceChildren(poster);
      toggle.textContent = playLabel;
      toggle.setAttribute("aria-pressed", "false");
      status.textContent = message;
    };

    const updatePreference = () => {
      showStatic();
      controls.hidden = preference.matches;
    };

    toggle.addEventListener("click", () => {
      if (preference.matches) return;
      if (pending || playing) {
        showStatic();
        return;
      }

      const request = ++generation;
      const image = new Image();
      pending = image;
      image.className = poster.className;
      image.alt = figure.dataset.animationAlt;
      image.decoding = "async";
      image.setAttribute("width", poster.getAttribute("width"));
      image.setAttribute("height", poster.getAttribute("height"));
      image.setAttribute("aria-describedby", link.getAttribute("aria-describedby"));
      toggle.textContent = "Cancel loading";
      status.textContent = "Loading animation…";

      image.addEventListener("load", () => {
        if (request !== generation || preference.matches) return;
        pending = null;
        playing = image;
        link.replaceChildren(image);
        toggle.textContent = "Stop animation";
        toggle.setAttribute("aria-pressed", "true");
        status.textContent = "";
      });

      image.addEventListener("error", () => {
        if (request !== generation) return;
        showStatic("Animation unavailable. The static figure remains available.");
      });

      // Request the original animated file only after an explicit play action.
      image.src = figure.dataset.animationSrc;
    });

    if (typeof preference.addEventListener === "function") {
      preference.addEventListener("change", updatePreference);
    } else if (typeof preference.addListener === "function") {
      preference.addListener(updatePreference);
    }
    updatePreference();
  });
})();

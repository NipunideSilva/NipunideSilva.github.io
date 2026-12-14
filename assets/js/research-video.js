(() => {
  "use strict";

  document.querySelectorAll("[data-research-video]").forEach((figure) => {
    if (figure.dataset.videoReady || typeof window.matchMedia !== "function") return;
    const link = figure.querySelector("[data-video-link]");
    const poster = figure.querySelector("[data-video-poster]");
    const controls = figure.querySelector("[data-video-controls]");
    const toggle = figure.querySelector("[data-animation-toggle]");
    const status = figure.querySelector("[data-animation-status]");
    if (!link || !poster || !controls || !toggle || !status) return;
    figure.dataset.videoReady = "true";

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let video = null;
    let userPaused = false;

    const updateControl = () => {
      if (!video) return;
      const action = video.paused ? "Resume" : "Pause";
      toggle.textContent = action;
      toggle.setAttribute("aria-label", `${action} Levy animation`);
    };

    const showStatic = () => {
      const previous = video;
      video = null;
      if (previous) {
        previous.pause();
        previous.removeAttribute("src");
        previous.load();
      }
      link.replaceChildren(poster);
      controls.hidden = true;
      status.textContent = "";
    };

    const play = (active) => {
      const attempt = active.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(() => {
          if (active !== video || preference.matches) return;
          updateControl();
          status.textContent = "Select Resume to play.";
        });
      }
    };

    const start = () => {
      if (preference.matches || video) return;
      const active = document.createElement("video");
      video = active;
      active.className = poster.className;
      active.width = Number(poster.getAttribute("width"));
      active.height = Number(poster.getAttribute("height"));
      active.poster = poster.getAttribute("src");
      active.muted = true;
      active.defaultMuted = true;
      active.autoplay = !userPaused;
      active.loop = true;
      active.playsInline = true;
      active.preload = "metadata";
      active.setAttribute("muted", "");
      active.setAttribute("playsinline", "");
      active.setAttribute("aria-label", figure.dataset.videoLabel);
      active.setAttribute("aria-describedby", link.getAttribute("aria-describedby"));

      active.addEventListener("play", () => {
        if (active !== video) return;
        status.textContent = "";
        updateControl();
      });
      active.addEventListener("pause", () => {
        if (active === video) updateControl();
      });
      active.addEventListener("error", () => {
        if (active === video) showStatic();
      });
      link.replaceChildren(active);
      controls.hidden = false;
      active.src = figure.dataset.videoSrc;
      updateControl();
      if (!userPaused) play(active);
    };

    toggle.addEventListener("click", () => {
      if (!video || preference.matches) return;
      userPaused = !video.paused;
      if (userPaused) video.pause();
      else play(video);
    });

    const updatePreference = () => {
      if (preference.matches) showStatic();
      else start();
    };
    if (typeof preference.addEventListener === "function") preference.addEventListener("change", updatePreference);
    else if (typeof preference.addListener === "function") preference.addListener(updatePreference);
    updatePreference();
  });
})();

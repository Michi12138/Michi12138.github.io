(() => {
  "use strict";

  const MUSIC_SRC = "assets/music/lucid-fall-toward-clouds.m4a";
  const ON_KEY = "michi:music:on";
  const TIME_KEY = "michi:music:time";

  const readStore = (key) => {
    try { return window.sessionStorage.getItem(key); } catch (error) { return null; }
  };
  const writeStore = (key, value) => {
    try { window.sessionStorage.setItem(key, value); } catch (error) { /* storage unavailable */ }
  };

  const audio = new Audio();
  audio.id = "site-music";
  audio.src = MUSIC_SRC;
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.3;
  audio.setAttribute("playsinline", "");
  audio.setAttribute("aria-hidden", "true");

  const button = document.createElement("button");
  button.id = "vinyl-toggle";
  button.className = "vinyl-toggle";
  button.type = "button";
  button.setAttribute("aria-label", "播放背景音乐：走向云端");
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = '<span class="vinyl-disc" aria-hidden="true"><span class="vinyl-label"></span></span>';

  document.body.appendChild(audio);
  document.body.appendChild(button);

  let wantsMusic = readStore(ON_KEY) !== "off";
  let pendingPlay = null;
  let unlockListeners = [];

  function syncButton(playing) {
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", playing ? "暂停背景音乐：走向云端" : "播放背景音乐：走向云端");
  }
  syncButton(false);

  const savedTime = Number(readStore(TIME_KEY) || 0);
  if (Number.isFinite(savedTime) && savedTime > 0.1) {
    const restoreTime = () => {
      try {
        audio.currentTime = Math.min(savedTime, Math.max(0, (audio.duration || 100) - 0.25));
      } catch (error) { /* metadata may not be ready yet */ }
    };
    if (audio.readyState >= 1) restoreTime();
    else audio.addEventListener("loadedmetadata", restoreTime, { once: true });
  }

  function disarmUnlock() {
    unlockListeners.forEach(([type, handler]) => window.removeEventListener(type, handler, true));
    unlockListeners = [];
  }

  function armUnlock() {
    if (unlockListeners.length) return;
    ["pointerdown", "touchstart", "keydown"].forEach((type) => {
      const handler = (event) => {
        if (event.target instanceof Element && event.target.closest("#vinyl-toggle")) return;
        attemptPlay();
      };
      window.addEventListener(type, handler, { capture: true, passive: true });
      unlockListeners.push([type, handler]);
    });
  }

  function attemptPlay() {
    if (!wantsMusic) return;
    if (!audio.paused) {
      syncButton(true);
      disarmUnlock();
      return;
    }
    if (pendingPlay) return;
    pendingPlay = audio.play().then(() => {
      syncButton(true);
      writeStore(ON_KEY, "on");
      disarmUnlock();
    }).catch(() => {
      syncButton(false);
      armUnlock();
    }).finally(() => {
      pendingPlay = null;
    });
  }

  button.addEventListener("click", () => {
    if (audio.paused) {
      wantsMusic = true;
      writeStore(ON_KEY, "on");
      attemptPlay();
    } else {
      wantsMusic = false;
      writeStore(ON_KEY, "off");
      audio.pause();
      syncButton(false);
    }
  });

  audio.addEventListener("play", () => syncButton(true));
  audio.addEventListener("pause", () => syncButton(false));

  function saveTime() {
    if (audio.currentTime > 0) writeStore(TIME_KEY, String(audio.currentTime));
  }
  window.addEventListener("pagehide", saveTime);
  window.addEventListener("beforeunload", saveTime);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveTime();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted && wantsMusic && audio.paused) attemptPlay();
  });

  // Default: try immediately. Browsers that block sound without a gesture get a
  // one-time first-interaction fallback (any click/touch/key starts it).
  attemptPlay();
})();

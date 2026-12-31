/* The book opens into four chapters. No dependencies. */
(() => {
  "use strict";

  const doc = document;
  const body = doc.body;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const viewNodes = [...doc.querySelectorAll("[data-view]")];
  const views = new Map(viewNodes.map((node) => [node.dataset.view, node]));
  const tabs = [...doc.querySelectorAll(".chapter-tab")];
  const bottleFlowers = [...doc.querySelectorAll(".bottle-flow image")];
  const viewStatus = doc.getElementById("view-status");
  const scrollMemory = Object.create(null);
  const viewOrder = [...views.keys()];
  const titles = {
    cover: "李淼 · 一本关于我的小书",
    about: "01 个人介绍 · 李淼的小书",
    work: "02 项目和实习经历 · 李淼的小书",
    skills: "03 个人技能和优势 · 李淼的小书",
    contact: "Contact me · 李淼的小书",
  };
  const statuses = {
    cover: "已回到书的目录。",
    about: "已翻到 01 个人介绍。",
    work: "已翻到 02 项目和实习经历。",
    skills: "已翻到 03 个人技能和优势。",
    contact: "已翻到最后一页 Contact me。",
  };

  if (history.scrollRestoration) history.scrollRestoration = "manual";

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const hashView = () => {
    const name = decodeURIComponent(location.hash.slice(1));
    return views.has(name) ? name : "cover";
  };

  let current = hashView();
  let busy = false;
  let queued = null;

  function applyVisibility(name) {
    for (const [key, node] of views) {
      const active = key === name;
      node.hidden = !active;
      node.setAttribute("aria-hidden", String(!active));
      node.inert = !active;
    }
    body.dataset.view = name;
    doc.title = titles[name] || doc.title;
  }

  function updateTitleAndStatus(name) {
    doc.title = titles[name] || doc.title;
    if (viewStatus) viewStatus.textContent = statuses[name] || "";
  }

  function setProgress(name) {
    const node = views.get(name);
    if (!node) return;
    const bar = node.querySelector(".chapter-bar__progress");
    if (!bar) return;
    const max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    const value = clamp(window.scrollY / max, 0, 1);
    node.style.setProperty("--progress", value.toFixed(3));
  }

  function focusHeading(name) {
    const node = views.get(name);
    if (!node) return;
    if (name === "cover") {
      const tab = tabs.find((item) => item.dataset.go === "about") || tabs[0];
      tab?.focus({ preventScroll: true });
      return;
    }
    const heading = node.querySelector("h1, h2");
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  function storeScroll() {
    scrollMemory[current] = window.scrollY;
  }

  function afterShown(name, { focus = true } = {}) {
    current = name;
    body.dataset.view = name;
    updateTitleAndStatus(name);
    window.scrollTo({ top: scrollMemory[name] || 0, left: 0, behavior: "instant" });
    setProgress(name);
    updateScrollDepth(name);
    if (name === "cover") {
      tabs.forEach((tab) => tab.classList.remove("is-blooming"));
      scheduleMichiGreeting(650);
    }
    if (name === "contact") startBottleFill();
    if (focus) focusHeading(name);
  }

  function show(name, { historyMode = "push", animate = true, focus = true } = {}) {
    if (!views.has(name)) return;
    if (evidenceTriggerEl) closeEvidence({ restoreFocus: false });
    clearWishBloom();
    if (name === current) {
      if (historyMode === "replace") {
        history.replaceState({ view: name }, "", name === "cover" ? location.pathname : "#" + name);
      }
      return;
    }
    if (busy) {
      queued = { name, historyMode, animate, focus };
      return;
    }

    busy = true;
    body.classList.add("is-turning");
    storeScroll();
    if (current === "contact") resetBottleFill();
    const previousName = current;
    const previous = views.get(previousName);
    const next = views.get(name);

    if (historyMode === "push") {
      history.pushState({ view: name }, "", name === "cover" ? location.pathname : "#" + name);
    } else if (historyMode === "replace") {
      history.replaceState({ view: name }, "", name === "cover" ? location.pathname : "#" + name);
    }
    if (animate && !reduceMotion.matches) launchDaisyFlight();
    if (name === "contact") resetBottleFill();

    const done = () => {
      busy = false;
      body.classList.remove("is-turning");
      afterShown(name, { focus });
      if (queued) {
        const job = queued;
        queued = null;
        show(job.name, { historyMode: job.historyMode, animate: job.animate, focus: job.focus });
      }
    };

    if (!animate || reduceMotion.matches || !previous || !next) {
      applyVisibility(name);
      done();
      return;
    }

    const out = previous.animate([
      { opacity: 1, transform: "perspective(1600px) translateZ(0) scale(1)", filter: "blur(0px)" },
      { opacity: 0, transform: "perspective(1600px) translateZ(360px) scale(1.06)", filter: "blur(8px)" },
    ], {
      duration: 390,
      easing: "cubic-bezier(.4, 0, .2, 1)",
      fill: "both",
    });

    // Animations can be throttled in a background tab. Both transitions also
    // have a timer fallback so navigation can never get stuck waiting for
    // Animation.finished.
    let outHandled = false;
    let outTimer = 0;
    const enter = () => {
      if (outHandled) return;
      outHandled = true;
      window.clearTimeout(outTimer);
      try { out.cancel(); } catch (error) { /* already cancelled */ }
      applyVisibility(name);
      window.scrollTo({ top: scrollMemory[name] || 0, left: 0, behavior: "instant" });
      const incomingDuration = name === "cover" ? 620 : 780;
      const incoming = next.animate([
        { opacity: 0, transform: "perspective(1600px) translateZ(-860px) scale(.68)", filter: "blur(9px)" },
        { opacity: 1, transform: "perspective(1600px) translateZ(0) scale(1)", filter: "blur(0px)" },
      ], {
        duration: incomingDuration,
        easing: "cubic-bezier(.16, 1, .3, 1)",
        fill: "both",
      });
      let inHandled = false;
      let inTimer = 0;
      const settle = () => {
        if (inHandled) return;
        inHandled = true;
        window.clearTimeout(inTimer);
        try { incoming.cancel(); } catch (error) { /* already cancelled */ }
        done();
      };
      incoming.finished.then(settle).catch(settle);
      inTimer = window.setTimeout(settle, incomingDuration + 140);
    };
    out.finished.then(enter).catch(enter);
    outTimer = window.setTimeout(enter, 520);
  }

  // ----- Click / keyboard / history navigation ------------------------------
  doc.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[data-go]");
    if (!link) return;
    event.preventDefault();
    if (link.classList.contains("skip-link") && current === "cover") {
      tabs[0]?.focus();
      return;
    }
    if (link.classList.contains("chapter-tab")) link.classList.add("is-blooming");
    show(link.dataset.go, { historyMode: "push" });
  });

  window.addEventListener("popstate", () => {
    show(hashView(), { historyMode: "none", animate: true });
  });

  doc.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && evidenceTriggerEl) {
      event.preventDefault();
      closeEvidence();
      return;
    }
    if (event.key !== "Escape" || current === "cover" || busy) return;
    event.preventDefault();
    show("cover", { historyMode: "push" });
  });

  // ----- Real daisy fields (instead of Daria's stars) -----------------------
  const daisyFiles = [
    "01-ivory", "02-butter", "03-apricot", "04-rose",
    "05-lilac", "06-cornflower", "07-iris", "08-blush",
  ].map((name) => `assets/daisy-garden/daisy-${name}.png`);

  function seededRandom(seed) {
    let a = seed >>> 0;
    return () => {
      a += 0x6d2b79f5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fillDaisyField(field, seed) {
    const random = seededRandom(seed);
    const small = window.matchMedia("(max-width: 700px)").matches;
    const count = small ? 7 : 13;
    const fragment = doc.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const image = doc.createElement("img");
      const roll = random();
      const index = roll < 0.68 ? 0 : 1 + Math.floor(random() * 7);
      image.alt = "";
      image.decoding = "async";
      image.loading = "lazy";
      image.draggable = false;
      image.src = daisyFiles[index];
      image.style.setProperty("--x", `${(-8 + random() * 116).toFixed(2)}%`);
      image.style.setProperty("--y", `${(-8 + random() * 112).toFixed(2)}%`);
      image.style.setProperty("--size", `${Math.round((small ? 38 : 55) + random() * (small ? 52 : 86))}px`);
      image.style.setProperty("--o", (0.1 + random() * 0.16).toFixed(2));
      image.dataset.speed = (0.035 + random() * 0.11).toFixed(3);
      image.style.setProperty("--r", `${Math.round(-30 + random() * 60)}deg`);
      image.style.setProperty("--dr", `${Math.round(-20 + random() * 40)}deg`);
      image.style.setProperty("--dx", `${Math.round(-20 + random() * 40)}px`);
      image.style.setProperty("--dy", `${Math.round(-28 + random() * 26)}px`);
      image.style.setProperty("--dur", `${(7 + random() * 8).toFixed(1)}s`);
      image.style.setProperty("--delay", `${(-random() * 9).toFixed(1)}s`);
      fragment.appendChild(image);
    }
    field.replaceChildren(fragment);
  }

  doc.querySelectorAll("[data-daisy-field]").forEach((field, i) => {
    fillDaisyField(field, 20270101 + i * 79);
  });

  // ----- Scroll: reveal + chapter progress -----------------------------------
  const reveals = [...doc.querySelectorAll("[data-reveal]")];
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;

  if (observer) reveals.forEach((element) => observer.observe(element));
  else reveals.forEach((element) => element.classList.add("is-visible"));

  let scrollQueued = false;
  window.addEventListener("scroll", () => {
    if (evidenceTriggerEl) closeEvidence({ restoreFocus: false });
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      setProgress(current);
      updateScrollDepth(current);
    });
  }, { passive: true });

  function updateScrollDepth(name) {
    const view = views.get(name);
    if (!view) return;
    const scrolled = window.scrollY;
    view.querySelectorAll(".daisy-field img").forEach((image) => {
      const speed = Number(image.dataset.speed || 0.06);
      image.style.translate = `0 ${(-scrolled * speed).toFixed(1)}px`;
    });
  }

  // ----- Little Michi says hello ---------------------------------------------
  const littleMichi = doc.getElementById("little-michi");
  let greeted = false;
  let greetingTimer = 0;

  function greetMichi() {
    if (!littleMichi) return;
    littleMichi.classList.remove("is-greeting");
    void littleMichi.offsetWidth;
    littleMichi.classList.add("is-greeting");
    window.clearTimeout(greetingTimer);
    greetingTimer = window.setTimeout(() => littleMichi.classList.remove("is-greeting"), 1420);
  }

  function scheduleMichiGreeting(delay = 650) {
    if (greeted || !littleMichi || reduceMotion.matches) return;
    greeted = true;
    window.setTimeout(greetMichi, delay);
  }

  littleMichi?.addEventListener("click", greetMichi);

  // ----- A little real-daisy weather when the page turns ---------------------
  const flightLayer = doc.getElementById("book-flight");
  let flightSeed = 0;
  function launchDaisyFlight() {
    if (!flightLayer || reduceMotion.matches) return;
    const random = seededRandom(20270101 + (flightSeed += 1) * 313);
    const narrow = window.innerWidth < 700;
    const count = narrow ? 7 : 13;
    const fragment = doc.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const image = doc.createElement("img");
      const angle = (i / count) * Math.PI * 2 + (random() - .5) * .55;
      const reach = Math.max(window.innerWidth, window.innerHeight) * (.23 + random() * .36);
      image.alt = "";
      image.decoding = "async";
      image.draggable = false;
      image.src = daisyFiles[random() < .7 ? 0 : 1 + Math.floor(random() * 7)];
      image.style.setProperty("--fsize", `${Math.round(22 + random() * 48)}px`);
      image.style.setProperty("--fx", `${(Math.cos(angle) * reach).toFixed(0)}px`);
      image.style.setProperty("--fy", `${(Math.sin(angle) * reach * .68).toFixed(0)}px`);
      image.style.setProperty("--fr", `${Math.round((random() - .5) * 190)}deg`);
      image.style.setProperty("--fdur", `${(0.9 + random() * .45).toFixed(2)}s`);
      image.style.setProperty("--fdelay", `${(random() * .11).toFixed(2)}s`);
      fragment.appendChild(image);
    }
    flightLayer.replaceChildren(fragment);
    window.setTimeout(() => flightLayer.replaceChildren(), 1500);
  }

  // ----- Pointer light on cards + wishing-bottle tilt ------------------------
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  function setupPointerMotion() {
    if (!finePointer.matches || reduceMotion.matches) return;
    doc.querySelectorAll(".work-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "20%");
      });
    });
    const bottle = doc.querySelector(".wish-bottle");
    if (bottle) {
      bottle.addEventListener("pointermove", (event) => {
        const rect = bottle.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width * 2 - 1;
        const y = (event.clientY - rect.top) / rect.height * 2 - 1;
        bottle.style.setProperty("--tilt-y", `${(x * 3.2).toFixed(2)}deg`);
        bottle.style.setProperty("--tilt-x", `${(-y * 2.4).toFixed(2)}deg`);
      });
      bottle.addEventListener("pointerleave", () => {
        bottle.style.setProperty("--tilt-y", "0deg");
        bottle.style.setProperty("--tilt-x", "0deg");
      });
    }
  }
  setupPointerMotion();

  // ----- Wish-bottle surprise: clicking the cork spills real daisies --------
  const wishBottle = doc.querySelector(".wish-bottle");
  const bottleCork = doc.getElementById("bottle-cork");
  const bottleCorkCue = doc.getElementById("bottle-cork-cue");
  const wishBloom = doc.getElementById("wish-bloom");
  const wishStatus = doc.getElementById("wish-status");
  const wishFlow = doc.querySelector(".bottle-flow");
  const hobbyLabels = [...doc.querySelectorAll(".bottle-hobby")];
  hobbyLabels.forEach((label, index) => label.style.setProperty("--i", String(index)));
  const wishCounter = (min, max) => min + Math.random() * (max - min);
  const wishDaisySources = [...doc.querySelectorAll(".bottle-flow image")]
    .map((image) => image.getAttribute("href"))
    .filter(Boolean);
  let wishBloomTimer = 0;
  let bottleCorkTimer = 0;
  let hobbyTimer = 0;

  function clearWishBloom() {
    window.clearTimeout(wishBloomTimer);
    window.clearTimeout(bottleCorkTimer);
    window.clearTimeout(hobbyTimer);
    if (wishBloom) wishBloom.replaceChildren();
    if (wishStatus) wishStatus.textContent = "";
    if (bottleCork) bottleCork.classList.remove("is-popped");
    if (wishBottle) wishBottle.classList.remove("is-spilling");
    if (wishFlow) wishFlow.classList.remove("is-written");
  }

  function spillWishBloom() {
    if (!wishBottle || !wishBloom || !wishDaisySources.length) return;
    clearWishBloom();
    if (wishBottle) {
      wishBottle.classList.add("is-spilling");
    }
    if (bottleCork) {
      bottleCork.classList.add("is-popped");
      bottleCorkTimer = window.setTimeout(() => {
        bottleCork.classList.remove("is-popped");
        wishBottle.classList.remove("is-spilling");
      }, 1100);
    }

    const layerRect = wishBloom.getBoundingClientRect();
    const svgRect = wishBottle.querySelector(".bottle-svg").getBoundingClientRect();
    const mouthViewportX = svgRect.left + svgRect.width * 0.5;
    const mouthViewportY = svgRect.top + svgRect.height * (68 / 660);
    const mouthX = mouthViewportX - layerRect.left;
    const mouthY = mouthViewportY - layerRect.top;
    const dxLimit = Math.max(70, Math.min(svgRect.width * 0.5, Math.min(mouthViewportX - 56, window.innerWidth - mouthViewportX - 56)));
    const upLimit = Math.max(30, Math.min(svgRect.height * 0.55, mouthViewportY - 56));
    const downLimit = Math.max(24, Math.min(svgRect.height * 0.35, window.innerHeight - mouthViewportY - 56));
    const reduced = reduceMotion.matches;
    const count = reduced ? 10 : (window.innerWidth < 600 ? 22 : 32);
    const sizeScale = Math.min(1, svgRect.width / 420);
    const fragment = doc.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const image = doc.createElement("img");
      image.className = "wish-bloom__daisy" + (reduced ? " is-still" : "");
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
      image.draggable = false;
      image.src = wishDaisySources[Math.floor(Math.random() * wishDaisySources.length)];

      const angle = ((i + 0.5) / count * 2 - 1) * Math.PI * 0.58;
      const horizontal = Math.sin(angle);
      const upward = Math.cos(angle);
      let dx;
      let dy;
      let sizeFactor;
      if (i % 5 === 4) {
        // A few blossoms slip over the rim and spill down the bottle's shoulders.
        dx = (horizontal >= 0 ? 1 : -1) * dxLimit * wishCounter(0.56, 1);
        dy = downLimit * wishCounter(0.12, 0.72);
        sizeFactor = wishCounter(0.72, 1.03);
      } else if (i % 5 === 3) {
        // Small flowers cling to the lip.
        dx = horizontal * dxLimit * wishCounter(0.18, 0.42);
        dy = -upLimit * wishCounter(0.1, 0.38);
        sizeFactor = wishCounter(0.55, 0.78);
      } else {
        // The main fan spills upward from the mouth.
        dx = horizontal * dxLimit * wishCounter(0.45, 0.98);
        dy = -upward * upLimit * wishCounter(0.45, 0.98);
        sizeFactor = wishCounter(0.72, 1);
      }
      if (reduced) {
        dx *= 0.74;
        dy = Math.min(dy, -upLimit * 0.24);
      }

      const size = Math.max(22, Math.round(wishCounter(36, 76) * sizeFactor * sizeScale));
      image.style.width = size + "px";
      image.style.left = mouthX + "px";
      image.style.top = mouthY + "px";
      image.style.setProperty("--dx", dx.toFixed(1) + "px");
      image.style.setProperty("--dy", dy.toFixed(1) + "px");
      image.style.setProperty("--rot", wishCounter(-140, 140).toFixed(0) + "deg");
      image.style.setProperty("--end-scale", wishCounter(0.86, 1.07).toFixed(2));
      image.style.setProperty("--dur", (reduced ? 0 : wishCounter(2.35, 3.25)).toFixed(2) + "s");
      image.style.setProperty("--delay", (reduced ? 0 : wishCounter(0, 0.14)).toFixed(2) + "s");
      fragment.appendChild(image);
    }

    wishBloom.replaceChildren(fragment);
    if (wishStatus) wishStatus.textContent = "瓶塞打开了，雏菊满溢出来。";
    // Hobbies arrive only after the spill has begun. If the bottle is not
    // full yet, wait for its remaining daisies before writing the words.
    const unfilled = bottleFlowers.reduce((count, flower) => count + (flower.classList.contains("is-filled") ? 0 : 1), 0);
    const hobbyDelay = reduced ? 350 : Math.max(900, 500 + unfilled * 280);
    hobbyTimer = window.setTimeout(() => {
      if (wishFlow) wishFlow.classList.add("is-written");
    }, hobbyDelay);
    wishBloomTimer = window.setTimeout(() => {
      wishBloom.replaceChildren();
      if (wishStatus) wishStatus.textContent = "";
    }, reduced ? 1900 : 3700);
  }

  if (bottleCork) {
    bottleCork.addEventListener("click", spillWishBloom);
    bottleCork.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      spillWishBloom();
    });
  }
  if (bottleCorkCue) bottleCorkCue.addEventListener("click", spillWishBloom);
  const bottleSvg = wishBottle?.querySelector(".bottle-svg");
  if (bottleSvg) {
    bottleSvg.addEventListener("click", (event) => {
      if (event.target.closest?.("#bottle-cork, #bottle-cork-cue")) return;
      spillWishBloom();
    });
  }

  // ----- Inline evidence cards (a local popover above the clicked words) -----
  const evidenceData = {
    modeling: {
      src: "assets/awards/modeling.jpg",
      width: 1000,
      height: 792,
      alt: "全国大学生数学建模竞赛获奖证书，东北林业大学，黑龙江赛区一等奖",
      caption: "全国大学生数学建模竞赛 · 黑龙江赛区一等奖",
    },
    logistics: {
      src: "assets/awards/logistics.jpg",
      width: 1200,
      height: 899,
      alt: "全国大学生物流设计大赛获奖证书，东北林业大学织里创想队，国赛二等奖",
      caption: "全国大学生物流设计大赛 · 国赛二等奖",
    },
    project: {
      src: "assets/awards/project.jpg",
      width: 992,
      height: 1618,
      alt: "大学生科研新训练项目结题证书：基于多模态下的课堂质量评价系统构建",
      caption: "大创科研项目 · 课堂多模态质量评价系统 · 结题证书",
    },
  };
  const evidencePopup = doc.getElementById("evidence-popover");
  const evidenceImage = doc.getElementById("evidence-image");
  const evidenceCaption = doc.getElementById("evidence-caption");
  const evidenceCloseButton = evidencePopup?.querySelector(".evidence-popover__close");
  let evidenceTriggerEl = null;
  let evidenceCloseTimer = 0;
  const evidencePreloaded = new Set();

  function preloadEvidence(key) {
    const item = evidenceData[key];
    if (!item || evidencePreloaded.has(key)) return;
    evidencePreloaded.add(key);
    const image = new Image();
    image.src = item.src;
  }

  function placeEvidence(trigger) {
    if (!evidencePopup || !trigger) return;
    const rect = trigger.getBoundingClientRect();
    const popupWidth = evidencePopup.offsetWidth;
    const popupHeight = evidencePopup.offsetHeight;
    const viewportWidth = doc.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    const margin = 12;
    const gap = 14;
    let left = rect.left + rect.width / 2 - popupWidth / 2;
    left = clamp(left, margin, Math.max(margin, viewportWidth - popupWidth - margin));
    let top = rect.top - popupHeight - gap;
    let placement = "above";
    if (top < margin) {
      top = rect.bottom + gap;
      placement = "below";
    }
    top = clamp(top, margin, Math.max(margin, viewportHeight - popupHeight - margin));
    evidencePopup.dataset.placement = placement;
    evidencePopup.style.left = `${Math.round(left)}px`;
    evidencePopup.style.top = `${Math.round(top)}px`;
    evidencePopup.style.setProperty("--arrow-x", `${Math.round(clamp(rect.left + rect.width / 2 - left, 20, popupWidth - 20))}px`);
    evidencePopup.style.setProperty("--evidence-origin", placement === "above" ? "100%" : "0%");
  }

  function closeEvidence({ restoreFocus = true } = {}) {
    if (!evidenceTriggerEl) return;
    const trigger = evidenceTriggerEl;
    evidenceTriggerEl = null;
    trigger.setAttribute("aria-expanded", "false");
    evidencePopup.classList.remove("is-open");
    window.clearTimeout(evidenceCloseTimer);
    evidenceCloseTimer = window.setTimeout(() => {
      if (!evidenceTriggerEl) evidencePopup.hidden = true;
    }, 220);
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function openEvidence(trigger) {
    const item = evidenceData[trigger.dataset.evidence];
    if (!item || !evidencePopup) return;
    if (evidenceTriggerEl === trigger) {
      closeEvidence();
      return;
    }
    if (evidenceTriggerEl) closeEvidence({ restoreFocus: false });
    window.clearTimeout(evidenceCloseTimer);
    evidenceTriggerEl = trigger;
    trigger.setAttribute("aria-expanded", "true");
    evidenceImage.src = item.src;
    evidenceImage.alt = item.alt;
    evidenceImage.width = item.width;
    evidenceImage.height = item.height;
    evidenceCaption.textContent = item.caption;
    evidencePopup.hidden = false;
    evidencePopup.classList.remove("is-open");
    placeEvidence(trigger);
    evidencePopup.focus({ preventScroll: true });
    const reveal = () => {
      if (evidenceTriggerEl !== trigger) return;
      placeEvidence(trigger);
      evidencePopup.classList.add("is-open");
    };
    requestAnimationFrame(reveal);
    window.setTimeout(reveal, 50);
  }

  // Split each evidence trigger into individual characters for the hover pop.
  doc.querySelectorAll(".evidence-trigger").forEach((trigger) => {
    let letterIndex = 0;
    const split = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        if (!node.textContent) return;
        const fragment = doc.createDocumentFragment();
        [...node.textContent].forEach((char) => {
          if (/\s/.test(char)) {
            fragment.appendChild(doc.createTextNode(char));
            return;
          }
          const span = doc.createElement("span");
          span.className = "evidence-char";
          span.textContent = char;
          span.style.setProperty("--i", String(letterIndex++));
          fragment.appendChild(span);
        });
        node.replaceWith(fragment);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== "BR") {
        [...node.childNodes].forEach(split);
      }
    };
    [...trigger.childNodes].forEach(split);
  });

  evidencePopup?.addEventListener("pointerdown", (event) => event.stopPropagation());
  evidenceCloseButton?.addEventListener("click", () => closeEvidence());
  evidenceImage?.addEventListener("load", () => {
    if (evidenceTriggerEl) placeEvidence(evidenceTriggerEl);
  });
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => {
      if (evidenceTriggerEl) placeEvidence(evidenceTriggerEl);
    }).observe(evidencePopup);
  }
  doc.querySelectorAll(".evidence-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => openEvidence(trigger));
    trigger.addEventListener("pointerenter", () => preloadEvidence(trigger.dataset.evidence));
    trigger.addEventListener("focus", () => preloadEvidence(trigger.dataset.evidence));
  });
  doc.addEventListener("pointerdown", (event) => {
    if (!evidenceTriggerEl) return;
    if (event.target.closest?.(".evidence-trigger, .evidence-popover")) return;
    closeEvidence({ restoreFocus: false });
  });

  // ----- Keep extending: wheel/touch at an edge reaches the next chapter -----
  let wheelTotal = 0;
  let wheelUntil = 0;
  let wheelReset = 0;
  function neighborView(direction) {
    const index = viewOrder.indexOf(current);
    return viewOrder[index + direction] || null;
  }
  window.addEventListener("wheel", (event) => {
    if (busy || event.ctrlKey || current === "cover" || Math.abs(event.deltaY) < 1) return;
    const direction = Math.sign(event.deltaY);
    const atEnd = window.scrollY + window.innerHeight >= doc.documentElement.scrollHeight - 2;
    const atStart = window.scrollY <= 1;
    if (!(direction > 0 ? atEnd : atStart)) return;
    const target = neighborView(direction);
    if (!target) return;
    event.preventDefault();
    if (Date.now() < wheelUntil) return;
    wheelTotal += event.deltaY;
    window.clearTimeout(wheelReset);
    wheelReset = window.setTimeout(() => { wheelTotal = 0; }, 220);
    if (Math.abs(wheelTotal) >= 95) {
      wheelTotal = 0;
      wheelUntil = Date.now() + 900;
      show(target, { historyMode: "push" });
    }
  }, { passive: false });

  let touchStart = null;
  window.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1 || busy || current === "cover") return;
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY, at: Date.now() };
  }, { passive: true });
  window.addEventListener("touchend", (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    const elapsed = Date.now() - touchStart.at;
    touchStart = null;
    if (elapsed > 700 || Math.abs(dx) > 70 || Math.abs(dy) < 72) return;
    const atEnd = window.scrollY + window.innerHeight >= doc.documentElement.scrollHeight - 2;
    const atStart = window.scrollY <= 1;
    const direction = dy < 0 ? 1 : -1;
    if (!(direction > 0 ? atEnd : atStart)) return;
    const target = neighborView(direction);
    if (target) show(target, { historyMode: "push" });
  }, { passive: true });

  // ----- Contact: the wish bottle fills one real daisy at a time -------------
  let bottleTimers = [];
  function resetBottleFill() {
    bottleTimers.forEach((timer) => window.clearTimeout(timer));
    bottleTimers = [];
    bottleFlowers.forEach((flower) => flower.classList.remove("is-filled"));
  }
  function startBottleFill() {
    resetBottleFill();
    const byFlowerBottom = [...bottleFlowers].sort((a, b) => {
      const ya = Number(a.getAttribute("y")) + Number(a.getAttribute("height"));
      const yb = Number(b.getAttribute("y")) + Number(b.getAttribute("height"));
      return yb - ya;
    });
    if (reduceMotion.matches) {
      byFlowerBottom.forEach((flower) => flower.classList.add("is-filled"));
      return;
    }
    byFlowerBottom.forEach((flower, index) => {
      bottleTimers.push(window.setTimeout(() => flower.classList.add("is-filled"), 450 + index * 280));
    });
  }

  // ----- Contact: copy phone / email ------------------------------------------
  const contactStatus = doc.getElementById("contact-status");
  async function copyContactValue(button) {
    const value = button.dataset.copy || "";
    const what = button.id === "copy-phone" ? "手机号" : "邮箱地址";
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch (error) { /* fall through to the selection fallback */ }
    if (!copied) {
      const scratch = doc.createElement("textarea");
      scratch.value = value;
      scratch.setAttribute("aria-hidden", "true");
      scratch.style.position = "fixed";
      scratch.style.left = "-9999px";
      scratch.style.opacity = "0";
      doc.body.appendChild(scratch);
      scratch.select();
      try { copied = doc.execCommand("copy"); } catch (error) { copied = false; }
      scratch.remove();
      button.focus();
    }
    if (copied) {
      button.textContent = "COPIED";
      if (contactStatus) contactStatus.textContent = what + "已复制";
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(() => { button.textContent = "COPY"; }, 1800);
    } else {
      if (contactStatus) contactStatus.textContent = "复制未成功，请手动选择" + what + "。";
    }
  }
  doc.querySelectorAll("button[data-copy]").forEach((button) => {
    button.addEventListener("click", () => copyContactValue(button));
  });

  // ----- First render ---------------------------------------------------------
  applyVisibility(current);
  if (location.hash && !views.has(decodeURIComponent(location.hash.slice(1)))) {
    history.replaceState({ view: "cover" }, "", location.pathname);
  } else {
    history.replaceState({ view: current }, "", location.hash || location.pathname);
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  updateTitleAndStatus(current);
  if (current === "cover") {
    scheduleMichiGreeting(900);
  }
  if (current === "contact") startBottleFill();
  setProgress(current);
  updateScrollDepth(current);

  window.addEventListener("resize", () => {
    if (evidenceTriggerEl) closeEvidence({ restoreFocus: false });
    setProgress(current);
    updateScrollDepth(current);
  }, { passive: true });

  window.__bookJourney = {
    state: () => ({ current, busy, queued: queued ? queued.name : null }),
    open: (name, options = {}) => show(name, { historyMode: "none", ...options }),
  };

  // Confirm the first cover reveal after fonts settle.
  root.classList.add("book-ready");
})();

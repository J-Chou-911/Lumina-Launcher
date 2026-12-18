"use strict";

(() => {
  const doc = document.documentElement;
  const get = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const hover = matchMedia("(any-hover: hover)");
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const query = new URLSearchParams(location.search);
  const settings = {
    get(key) {
      try { return localStorage.getItem("lumina-" + key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem("lumina-" + key, value); } catch { /* Private window. */ }
    }
  };

  const pickTheme = mode => {
    doc.style.setProperty("--change", mode === "light" ? ".72s" : ".35s");
    doc.dataset.theme = mode;
    get('meta[name="theme-color"]').content = {light: "#fbf9f5", dark: "#1a1715", oled: "#000000"}[mode];
    for (const button of all("[data-mode]")) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
  };
  const saved = settings.get("theme");
  pickTheme(["light", "dark", "oled"].includes(saved) ? saved : dark.matches ? "dark" : "light");
  for (const button of all("[data-mode]")) {
    button.addEventListener("click", () => {
      pickTheme(button.dataset.mode);
      settings.set("theme", button.dataset.mode);
    });
  }
  dark.addEventListener("change", () => {
    if (!settings.get("theme")) pickTheme(dark.matches ? "dark" : "light");
  });

  const intro = get("#intro-demo");
  const introButton = get("#intro-play");
  const cinema = get("#cinema");
  const film = get("#film");
  const progress = get(".timeline span");
  const slider = get("#layer");
  const layers = get("#layer-image");
  const layerButton = get("#layer-play");
  const originalTitle = document.title;
  const pluginPage = document.body.hasAttribute("data-plugin");
  const studioPage = document.body.hasAttribute("data-studio");
  const pageLinks = all("[data-page]").map(link => [link, link.getAttribute("href").split("#")]);
  const translations = [
    ["[data-zh]", "zh", "textContent"],
    ["[data-alt]", "alt", "alt"],
    ["[data-label]", "label", "ariaLabel"]
  ].flatMap(([selector, key, attribute]) => all(selector).map(node => ({
    node, attribute, en: node[attribute], zh: node.dataset[key]
  })));
  let chinese = /^zh\b/i.test(query.get("lang") || settings.get("lang") || navigator.language);
  let activePreview = null;
  let layerPlaying = false;
  let layerTimer;
  let displayed = 7;
  let direction = -1;
  let revision = 0;
  const t = (en, zh) => chinese ? zh : en;

  function playbackLabel(button, playing, subject) {
    const action = playing ? t("Pause", "暂停") : t("Play", "播放");
    button.title = button.ariaLabel = action + (chinese ? "" : " ") + subject;
    button.querySelector("use").setAttribute("href", playing ? "#pause-icon" : "#play-icon");
  }
  function refreshControls() {
    playbackLabel(introButton, activePreview?.canvas === intro, pluginPage ? t("Sable preview", "Sable 预览") : t("launcher tour", "启动器演示"));
    if (layerButton) playbackLabel(layerButton, layerPlaying, t("layers", "分层演示"));
  }
  function setLanguage() {
    doc.lang = t("en", "zh-CN");
    document.title = t(originalTitle, studioPage ? "渲染与导出 · Lumina 启动器" : pluginPage ? "机械动力蓝图库 · Lumina 启动器" : "Lumina 启动器 · Windows 上的 Minecraft Java 版");
    for (const [link, [destination, id]] of pageLinks) {
      link.href = destination + "?lang=" + doc.lang + (id ? "#" + id : "");
    }
    for (const {node, attribute, en, zh} of translations) node[attribute] = t(en, zh);
    for (const button of all("[data-mode]")) button.title = button.ariaLabel;
    const next = get("#language span");
    next.textContent = t("中文", "EN");
    next.lang = t("zh-CN", "en");
    get("#language").ariaLabel = t("切换到简体中文", "Switch to English");
    for (const link of all("[data-notes]")) link.hash = chinese ? "简体中文" : link.dataset.notes;
    if (studioPage) {
      document.dispatchEvent(new Event("lumina-language"));
      return;
    }
    refreshControls();
    if (slider) describeLayer();
    if (model) describeModel();
    updateFilm();
  }
  get("#language").addEventListener("click", () => {
    chinese = !chinese;
    settings.set("lang", t("en", "zh-CN"));
    setLanguage();
    if (query.has("lang")) {
      query.set("lang", doc.lang);
      try { history.replaceState(null, "", "?" + query + location.hash); } catch { /* Local preview. */ }
    }
  });

  if (studioPage) {
    setLanguage();
    doc.classList.add("js");
    return;
  }

  // All controls share the same native display lists, including the enlarged view.
  const filmPlay = get("#film-play");
  const position = get("#position");
  const updateFilm = () => playbackLabel(filmPlay, player.playing, t("demo", "演示"));
  const player = new LuminaDemo(film, fraction => {
    position.value = String(Math.round(fraction * 1000));
    position.style.setProperty("--pos", (fraction * 100) + "%");
  });
  const previews = all(".preview").map(link => {
    const canvas = link.querySelector("canvas");
    const onTime = canvas === intro ? value => {
      progress.style.transform = "scaleX(" + value + ")";
    } : null;
    return {link, canvas, player: new LuminaDemo(canvas, onTime), lastInput: null, intent: null};
  });
  const hero = previews.find(p => p.canvas === intro);
  const lazy = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const item = previews.find(p => p.link === entry.target);
      if (!item.player.playing) item.player.poster();
      lazy.unobserve(item.link);
    }
  }, {rootMargin: "220px"});

  function stopPreview(item = activePreview) {
    if (!item || item !== activePreview) return;
    activePreview = null;
    item.intent = null;
    item.player.pause();
    item.player.poster();
    item.link.classList.remove("playing");
    refreshControls();
  }
  function startPreview(item, intent) {
    if (cinema.open || document.hidden) return;
    if (item === activePreview) {
      item.intent = intent;
      return;
    }
    stopPreview();
    activePreview = item;
    item.intent = intent;
    item.player.play(0);
    refreshControls();
  }
  function togglePreview(item) {
    if (activePreview === item) stopPreview(item);
    else startPreview(item, "explicit");
  }
  for (const item of previews) {
    const {link, canvas} = item;
    if (item === hero) item.player.poster();
    else lazy.observe(link);
    link.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch" && hover.matches && !event.buttons && activePreview !== item) {
        startPreview(item, "hover");
      }
    });
    link.addEventListener("pointerleave", () => {
      if (item.intent === "hover") stopPreview(item);
    });
    link.addEventListener("pointerdown", event => { item.lastInput = event.pointerType; });
    link.addEventListener("keydown", event => {
      item.lastInput = "keyboard";
      if (event.code === "Space") {
        event.preventDefault();
        if (!event.repeat) togglePreview(item);
      }
    });
    link.addEventListener("click", event => {
      if (event.detail && (event.pointerType === "touch" || item.lastInput === "touch")) {
        event.preventDefault();
        togglePreview(item);
      }
    });
    link.addEventListener("blur", () => {
      if (item.lastInput === "keyboard") stopPreview(item);
    });
    canvas.addEventListener("demoplay", () => {
      if (activePreview === item) link.classList.add("playing");
    });
    canvas.addEventListener("demoerror", () => stopPreview(item));
  }

  introButton.addEventListener("click", () => togglePreview(hero));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopPreview();
      stopLayers();
      player.pause();
      updateFilm();
    }
  });

  for (const link of all("[data-view]")) link.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0) return;
    event.preventDefault();
    const clip = link.closest("[data-clip]");
    const preview = previews.find(p => clip.contains(p.link));
    const time = preview.player.time;
    stopPreview();
    stopLayers();
    get("#clip-name").textContent = clip.querySelector(".clip-title").textContent;
    player.reset(clip.dataset.clip);
    cinema.showModal();
    player.play(time);
    updateFilm();
  });
  function toggleFilm() {
    if (player.playing) player.pause();
    else player.play();
    updateFilm();
  }
  filmPlay.addEventListener("click", toggleFilm);
  film.addEventListener("click", toggleFilm);
  film.addEventListener("demoerror", updateFilm);
  position.addEventListener("input", () => player.seek(Number(position.value) / 1000));
  cinema.addEventListener("keydown", event => {
    if (event.code === "Space" && event.target === position) {
      event.preventDefault();
      toggleFilm();
    }
  });
  cinema.addEventListener("click", event => {
    if (event.target !== cinema) return;
    const r = cinema.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) cinema.close();
  });
  cinema.addEventListener("close", () => {
    player.reset(null);
    position.value = "0";
    position.style.setProperty("--pos", "0%");
  });

  // Use the same perspective and block origin as the transparent blueprint renders.
  // The floor lies half a schematic height below the camera target.
  function floorProjection([sx, sy, sz], w, h, yaw, pitch, zoom, pan) {
    const radians = Math.PI / 180;
    const sa = Math.sin(yaw * radians), ca = Math.cos(yaw * radians);
    const sp = Math.sin(pitch * radians), cp = Math.cos(pitch * radians);
    const span = Math.hypot(sx, sz);
    const scale = Math.min(w / span, h / (.57 * span + .9 * sy)) * .89 * zoom;
    const distance = Math.max(6, Math.hypot(span, sy) * 2.55);
    const y = -sy / 2;
    return (x, z) => {
      const along = sa * x + ca * z;
      const s = scale * distance / (distance - cp * along - sp * y);
      return [w / 2 + (ca * x - sa * z) * s, h * (.5 + pan) + (sp * along - cp * y) * s];
    };
  }
  function makeFloor(image, width, height, pitch, zoom, pan) {
    const ns = "http://www.w3.org/2000/svg";
    const grid = document.createElementNS(ns, "svg");
    grid.setAttribute("class", "ground-grid");
    grid.setAttribute("aria-hidden", "true");
    grid.setAttribute("viewBox", "0 0 " + width + " " + height);
    grid.setAttribute("preserveAspectRatio", "none");
    const lines = document.createElementNS(ns, "path");
    lines.setAttribute("vector-effect", "non-scaling-stroke");
    grid.append(lines);
    image.before(grid);
    return (size, yaw) => {
      const [sx, , sz] = size;
      const project = floorProjection(size, width, height, yaw, pitch, zoom, pan);
      const reach = Math.ceil(1.15 * Math.hypot(sx, sz));
      const point = (x, z) => {
        const [u, v] = project(x, z);
        return u.toFixed(4) + " " + v.toFixed(4);
      };
      let path = "";
      for (let i = -reach; i <= reach; i++) {
        const x = i + (sx % 2) / 2;
        const z = i + (sz % 2) / 2;
        path += "M" + point(x, -reach) + "L" + point(x, reach);
        path += "M" + point(-reach, z) + "L" + point(reach, z);
      }
      lines.setAttribute("d", path);
    };
  }
  // Slicing only hides blocks. All ten layers retain the full warehouse's camera.
  if (layers) makeFloor(layers, 1200, 936, 30, 1.045, -.04)([24, 10, 15], 33);

  // Count non-air schematic entries in each Y slice. The viewer is cumulative.
  const perLayer = [353, 296, 291, 277, 291, 293, 280, 286, 287, 298];
  const frames = new Map();
  function describeLayer() {
    const count = perLayer.slice(0, displayed).reduce((sum, n) => sum + n, 0).toLocaleString("en-US");
    get("#level").value = displayed + " / 10";
    get("#block-count").textContent = count + t(" blocks", " 个方块");
    layers.alt = t("Warehouse schematic through layer " + displayed, "仓库蓝图，显示至第 " + displayed + " 层");
    slider.setAttribute("aria-valuetext", t("Layer " + displayed + " of 10", "第 " + displayed + " 层，共 10 层"));
  }
  function loadLayer(n) {
    if (frames.has(n)) return frames.get(n);
    const img = new Image();
    img.src = "assets/blueprints/layers/layer-" + String(n).padStart(2, "0") + ".webp";
    const ready = img.decode().then(() => img).catch(() => {
      frames.delete(n);
      return null;
    });
    frames.set(n, ready);
    return ready;
  }
  function setThumb(n) {
    slider.value = n;
    slider.style.setProperty("--pos", (n - 1) * 100 / 9 + "%");
  }
  async function showLayer(n) {
    const id = ++revision;
    setThumb(n);
    const frame = await loadLayer(n);
    if (id !== revision) return;
    if (!frame) {
      stopLayers();
      setThumb(displayed);
      get("#block-count").textContent = t("Layer unavailable", "此层图片暂不可用");
      return;
    }
    layers.src = frame.src;
    displayed = n;
    describeLayer();
    if (layerPlaying) layerTimer = setTimeout(advanceLayer, n === 1 || n === 10 ? 1100 : 480);
  }
  function advanceLayer() {
    if (displayed === 1) direction = 1;
    if (displayed === 10) direction = -1;
    showLayer(displayed + direction);
  }
  function stopLayers() {
    layerPlaying = false;
    clearTimeout(layerTimer);
    refreshControls();
  }
  slider?.addEventListener("input", () => {
    stopLayers();
    showLayer(Number(slider.value));
  });
  layerButton?.addEventListener("click", () => {
    if (layerPlaying) return stopLayers();
    layerPlaying = true;
    refreshControls();
    advanceLayer();
  });
  // Each Sable file has 36 real views. Swap the sheet only after it decodes.
  const angle = get("#angle");
  const spin = get("#spin");
  const model = get("#model");
  const orbitFloor = spin && makeFloor(spin, 896, 652, 21, 1.06, -.025);
  const modelInfo = {
    vehicle: {name: ["Painted Sable off-roader", "Sable 涂装线控版越野车"], size: [8, 6, 12], blocks: 247, entities: 3},
    frame: {name: ["Bare Sable chassis", "Sable 越野底盘"], size: [5, 4, 9], blocks: 82, entities: 2}
  };
  let shownModel = "vehicle";
  let loadId = 0;
  let drag;

  function rotate(index) {
    const step = ((index % 36) + 36) % 36;
    orbitFloor(modelInfo[shownModel].size, 37 + step * 10);
    const degrees = step * 10 + "°";
    angle.value = step;
    angle.style.setProperty("--pos", step * 100 / 35 + "%");
    get("#degrees").value = degrees;
    angle.setAttribute("aria-valuetext", degrees);
    const x = -100 * (step % 6) / 6;
    const y = -100 * Math.floor(step / 6) / 6;
    model.style.transform = "translate(" + x + "%," + y + "%)";
  }

  function describeModel() {
    const info = modelInfo[shownModel];
    model.alt = t(...info.name);
    get("#model-facts").textContent = info.size.join(" × ") + " · " +
      info.blocks + t(" blocks", " 个方块") + " · " + info.entities + t(" entities", " 个实体");
  }
  for (const button of all("[data-model]")) {
    button.addEventListener("click", async () => {
      const next = button.dataset.model;
      if (!Object.hasOwn(modelInfo, next)) return;
      const id = ++loadId;
      get(".orbit .error").hidden = true;
      spin.setAttribute("aria-busy", "true");
      const sheet = new Image();
      sheet.src = "assets/blueprints/sable/" + next + ".webp";
      try {
        await sheet.decode();
        if (id !== loadId) return;
        model.src = sheet.src;
        shownModel = next;
        rotate(Number(angle.value));
        for (const option of all("[data-model]")) option.setAttribute("aria-pressed", String(option === button));
        describeModel();
      } catch {
        if (id === loadId) get(".orbit .error").hidden = false;
      } finally {
        if (id === loadId) spin.removeAttribute("aria-busy");
      }
    });
  }
  model?.addEventListener("error", () => { get(".orbit .error").hidden = false; });
  angle?.addEventListener("input", () => rotate(Number(angle.value)));
  spin?.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    spin.setPointerCapture(event.pointerId);
    spin.classList.add("dragging");
    drag = {id: event.pointerId, x: event.clientX, start: Number(angle.value), width: spin.clientWidth};
  });
  spin?.addEventListener("pointermove", event => {
    if (event.pointerId !== drag?.id) return;
    const step = drag.start + Math.round(36 * (event.clientX - drag.x) / drag.width);
    if (step === drag.step) return;
    drag.step = step;
    rotate(step);
  });
  spin?.addEventListener("lostpointercapture", event => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    spin.classList.remove("dragging");
  });
  if (angle) rotate(0);

  // One large stage, with a stable URL for each launcher screen.
  const tools = get(".tools");
  if (tools) {
    const tabs = all("[data-open]");
    const panels = tabs.map(tab => document.getElementById(tab.dataset.open));
    const items = panels.map(panel => previews.find(item => panel.contains(item.link)));
    let current = -1;
    let delay;
    tools.setAttribute("role", "tablist");
    function show(index, play) {
      clearTimeout(delay);
      if (index !== current) {
        if (current >= 0) stopPreview(items[current]);
        current = index;
        tabs.forEach((tab, i) => {
          tab.setAttribute("aria-selected", String(index === i));
          tab.tabIndex = index === i ? 0 : -1;
          panels[i].hidden = index !== i;
        });
      }
      if (play) startPreview(items[index], "gallery");
    }
    const fromLink = () => tabs.findIndex(tab => tab.hash === location.hash);
    function followLink() {
      const index = fromLink();
      if (index < 0) return;
      show(index, false);
      get("#screenshots").scrollIntoView({behavior: "instant"});
    }
    tabs.forEach((tab, index) => {
      tab.id = "tab-" + tab.dataset.open;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", tab.dataset.open);
      panels[index].setAttribute("role", "tabpanel");
      panels[index].setAttribute("aria-labelledby", tab.id);
      tab.addEventListener("pointerenter", event => {
        if (!hover.matches || event.pointerType === "touch" || event.buttons) return;
        clearTimeout(delay);
        delay = setTimeout(() => show(index, true), 115);
      });
      tab.addEventListener("pointerleave", () => clearTimeout(delay));
      tab.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        show(index, true);
        try { history.replaceState(null, "", tab.hash); } catch { /* Local preview. */ }
      });
      tab.addEventListener("keydown", event => {
        const last = tabs.length - 1;
        const next = {ArrowUp: index - 1, ArrowLeft: index - 1, ArrowRight: index + 1,
          ArrowDown: index + 1, Home: 0, End: last, " ": index}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        const target = (next + tabs.length) % tabs.length;
        tabs[target].focus();
        tabs[target].click();
      });
    });
    const leaveGallery = () => {
      if (activePreview?.intent === "gallery") stopPreview();
    };
    get(".showcase").addEventListener("pointerleave", e => {
      if (e.pointerType !== "touch") leaveGallery();
    });
    get(".showcase").addEventListener("focusout", e => {
      // Hiding the previously focused panel after closing the dialog briefly focuses the body.
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) leaveGallery();
    });
    show(Math.max(0, fromLink()), false);
    window.addEventListener("hashchange", followLink);
    if (fromLink() >= 0) window.addEventListener("load", followLink, {once: true});
  }

  // Each block lights up at the response end for one 2 MiB range.
  const segments = get(".segments");
  if (segments) {
    for (const time of segments.dataset.schedule.split(",")) {
      const cell = document.createElement("span");
      cell.style.setProperty("--end", time + "ms");
      segments.append(cell);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function replay() {
      segments.classList.remove("running");
      void segments.offsetWidth;
      segments.classList.add("running");
    }
    const playOnce = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!reduced.matches) replay();
      playOnce.disconnect();
    });
    playOnce.observe(segments);
    const button = get("#replay");
    button.addEventListener("click", replay);
    button.hidden = reduced.matches;
    reduced.addEventListener("change", () => { button.hidden = reduced.matches; });
  }

  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target !== layers) {
        if (activePreview?.link === entry.target && entry.intersectionRatio < .1) stopPreview();
      } else if (entry.intersectionRatio < .1) stopLayers();
      else if (!navigator.connection?.saveData) {
        for (const i of [6, 8]) loadLayer(i);
      }
    }
  }, {threshold: .1, rootMargin: "-78px 0px 0px 0px"});
  window.addEventListener("hashchange", () => {
    if (activePreview && !activePreview.link.closest(":target")) stopPreview();
    if (location.hash !== "#create") stopLayers();
  });
  setLanguage();
  doc.classList.add("js");
  for (const {link} of previews) watcher.observe(link);
  if (layers) watcher.observe(layers);
})();

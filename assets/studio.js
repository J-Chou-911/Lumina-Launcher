"use strict";

(() => {
  const get = id => document.getElementById(id);
  const frame = get("canvas");
  const split = get("split");
  const detail = get("detail");
  const gray = get("gray");
  const grain = get("grain");
  const images = frame.querySelectorAll(".renders > div");
  const scenes = document.querySelectorAll("[data-scene]");
  const backgrounds = document.querySelectorAll("[data-bg]");
  const light = frame.querySelector(".light");
  const trace = frame.querySelector(".trace");

  function moveDivider() {
    const value = split.valueAsNumber;
    frame.style.setProperty("--split", value + "%");
    const zh = document.documentElement.lang.startsWith("zh");
    split.setAttribute("aria-valuetext", zh
      ? "轻量 " + value + "%，光追 " + (100 - value) + "%"
      : value + "% Light, " + (100 - value) + "% Trace");
    const visible = frame.clientWidth * .01;
    light.style.visibility = value * visible < light.offsetWidth + 19 ? "hidden" : "";
    trace.style.visibility = (100 - value) * visible < trace.offsetWidth + 19 ? "hidden" : "";
  }
  split.addEventListener("input", moveDivider);
  document.addEventListener("lumina-language", moveDivider);
  new ResizeObserver(moveDivider).observe(frame);
  moveDivider();
  detail.addEventListener("click", () => {
    detail.setAttribute("aria-pressed", String(frame.toggleAttribute("data-close")));
  });

  // Only the page background changes. Generate one small tile and adjust its opacity.
  function makeGrain() {
    const tile = document.createElement("canvas");
    tile.width = tile.height = 128;
    const context = tile.getContext("2d");
    if (!context) return;
    const noise = context.createImageData(tile.width, tile.height);
    let seed = 137;
    for (let i = 0; i < noise.data.length; i += 4) {
      seed = Math.imul(seed, 1664525) + 1013904223 | 0;
      noise.data[i] = noise.data[i+1] = noise.data[i+2] = seed >>> 24;
      noise.data[i+3] = 255;
    }
    context.putImageData(noise, 0, 0);
    frame.style.setProperty("--tile", "url(" + tile.toDataURL() + ")");
  }
  function shade() {
    const value = gray.valueAsNumber;
    frame.style.setProperty("--hi", 10 + .9 * value + "%");
    frame.style.setProperty("--lo", 2 + .79 * value + "%");
    frame.style.setProperty("--grain", String(grain.valueAsNumber * .0025));
  }
  makeGrain();
  shade();
  for (const slider of [gray, grain]) slider.addEventListener("input", shade);
  for (const option of backgrounds) {
    option.addEventListener("click", () => {
      const clear = option.dataset.bg === "clear";
      for (const item of backgrounds) item.setAttribute("aria-pressed", String(item === option));
      frame.toggleAttribute("data-clear", clear);
      gray.disabled = grain.disabled = clear;
    });
  }

  // Decode a matched pair before swapping either side. Obsolete requests never win.
  let request = 0;
  let current = "day";
  const error = get("load-error");
  const loading = get("loading");
  function finish() {
    frame.setAttribute("aria-busy", "false");
    loading.hidden = true;
  }
  for (const image of frame.querySelectorAll(".renders img")) {
    const fail = () => { if (image.isConnected && request === 0) error.hidden = false; };
    image.addEventListener("error", fail, {once: true});
    if (image.complete && !image.naturalWidth) fail();
  }
  async function choose(scene) {
    const token = ++request;
    if (scene === current && error.hidden &&
        [...images].every(box => box.firstElementChild.naturalWidth)) {
      finish();
      return;
    }
    error.hidden = true;
    frame.setAttribute("aria-busy", "true");
    const delay = setTimeout(() => {
      if (token === request) loading.hidden = false;
    }, 180);
    try {
      const pair = await Promise.all(["light", "trace"].map(async mode => {
        const image = new Image(1600, 1000);
        image.alt = "";
        image.src = "assets/studio/" + scene + "-" + mode + ".webp";
        await image.decode();
        return image;
      }));
      if (token !== request) return;
      images.forEach((box, i) => box.replaceChildren(pair[i]));
      for (const item of scenes) item.setAttribute("aria-pressed", String(item.dataset.scene === scene));
      for (const item of document.querySelectorAll("[data-about]")) item.hidden = item.dataset.about !== scene;
      frame.style.setProperty("--glow", {day:"27%", dusk:"85%", lamps:"46%"}[scene]);
      current = scene;
    } catch {
      if (token === request) error.hidden = false;
    } finally {
      clearTimeout(delay);
      if (token === request) finish();
    }
  }
  for (const item of scenes) item.addEventListener("click", () => choose(item.dataset.scene));
})();

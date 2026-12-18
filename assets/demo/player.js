"use strict";

(() => {
  // Each scene is a compact display list captured from the launcher's 1200 × 750 layout.
  const root = document.documentElement;
  const media = new URL("./", document.currentScript.src);
  const revision = new URL(document.currentScript.src).search;
  const scenes = new Map();
  const images = new Map();
  const paths = new Map();
  const tints = new Map();
  const players = new Set();
  const themeIndex = () => ({ light: 0, dark: 1, oled: 2 })[root.dataset.theme] || 0;
  const backgrounds = ["#faf8f5", "#0e0d0b", "#000000"];

  function bitmap(file) {
    if (!images.has(file)) {
      const img = new Image();
      img.decoding = "async";
      img.src = new URL(file, media);
      images.set(file, img.decode().then(() => img).catch(error => {
        images.delete(file);
        throw error;
      }));
    }
    return images.get(file);
  }

  async function readScene(name) {
    const response = await fetch(new URL("scenes/" + name + ".json" + revision, media));
    if (!response.ok) throw Error("Cannot load " + name);
    const model = await response.json();
    // A run reuses a span of the preceding frame, optionally translated as one group.
    const pool = model.nodes;
    let previous = [];
    model.frames = model.frames.map(frame => {
      const rows = [];
      for (const entry of frame) {
        if (typeof entry === "number") {
          rows.push(pool[entry]);
          continue;
        }
        const [start, count, dx, dy] = entry;
        for (let i = start; i < start + count; ++i) {
          const source = previous[i];
          if (dx === undefined) rows.push(source);
          else {
            const copy = source.slice();
            copy[0] += dx;
            copy[1] += dy;
            rows.push(copy);
          }
        }
      }
      previous = rows;
      return rows;
    });
    delete model.nodes;
    model.bitmaps = [];
    return model;
  }

  function loadScene(name) {
    if (!scenes.has(name)) scenes.set(name, readScene(name).catch(error => {
      scenes.delete(name);
      throw error;
    }));
    return scenes.get(name);
  }

  async function prepare(model, page) {
    const required = page === "poster" ? model.posterFiles : model.files.map((_, i) => i);
    await Promise.all(required.map(async i => {
      model.bitmaps[i] ||= await bitmap(model.files[i]);
    }));
  }

  function fillBox(ctx, x, y, w, h, radii = 0) {
    ctx.beginPath();
    if (radii) ctx.roundRect(x, y, w, h, radii);
    else ctx.rect(x, y, w, h);
  }

  function applyClip(ctx, area) {
    const [x,y,w,h,radii] = area;
    fillBox(ctx, x, y, w, h, radii);
    ctx.clip();
  }

  function drawArt(ctx, scene, id, ink, x, y, w, h) {
    const [page, sx, sy, sw, sh] = scene.sprites[id];
    const img = scene.bitmaps[page];
    if (!img) return;
    if (!ink) {
      ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
      return;
    }
    const key = [scene.files[page], sx, sy, sw, sh, ink].join("/");
    let tinted = tints.get(key);
    if (!tinted) {
      tinted = document.createElement("canvas");
      tinted.width = sw;
      tinted.height = sh;
      const layer = tinted.getContext("2d");
      layer.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
      layer.globalCompositeOperation = "source-in";
      layer.fillStyle = ink;
      layer.fillRect(0, 0, sw, sh);
      if (tints.size >= 320) tints.delete(tints.keys().next().value);
      tints.set(key, tinted);
    }
    ctx.drawImage(tinted, x, y, w, h);
  }

  const measured = new Map();
  function layoutText(ctx, value, width, wrapping, ellipsis, size) {
    const key = [ctx.font, ctx.letterSpacing, value, width, wrapping, ellipsis].join("|");
    if (measured.has(key)) return measured.get(key);
    const lines = [];
    const fits = s => ctx.measureText(s).width <= width + 1;
    for (const paragraph of value.split("\n")) {
      if (!wrapping || fits(paragraph)) {
        let s = paragraph;
        if (ellipsis && !fits(s) && ctx.measureText(s).width > width + size * .34) {
          let lo = 0, hi = s.length;
          while (lo < hi) {
            const mid = Math.ceil((lo + hi) / 2);
            if (fits(s.slice(0, mid) + "…")) lo = mid;
            else hi = mid - 1;
          }
          s = s.slice(0, lo) + "…";
        }
        lines.push(s);
        continue;
      }
      let line = "";
      for (const token of paragraph.match(/[a-z0-9._/-]+|./gi) || []) {
        if (line && !fits(line + token)) {
          lines.push(line.trimEnd());
          line = token.trimStart();
        } else {
          line += token;
        }
      }
      lines.push(line.trimEnd());
    }
    if (measured.size > 3500) measured.clear();
    measured.set(key, lines);
    return lines;
  }

  function drawLabel(ctx, op, colors, x, y, w, h) {
    const [, value, ink, size, weight, spacing, align, vertical, wrap, elide, family] = op;
    // Slint resolves Segoe UI Medium to the regular face on this build.
    ctx.font = (weight === 500 ? 400 : weight) + " " + size + 'px "' + (family || "Segoe UI") + '", "Segoe UI", "Microsoft YaHei UI", sans-serif';
    ctx.textAlign = ["left", "center", "right"][align];
    ctx.textBaseline = "middle";
    if (spacing) ctx.letterSpacing = spacing + "px";
    ctx.fillStyle = colors[ink];
    const lines = layoutText(ctx, value, w, wrap, elide, size);
    const step = size * 1.33;
    const block = lines.length * step;
    const tx = x + align * w / 2 - .22;
    const top = y + vertical * (h - block) / 2 + step * .5 + size * .14;
    fillBox(ctx, x - .15, y, w + .3, h);
    ctx.clip();
    for (let j = 0; j < lines.length; j++) {
      const ty = top + j * step;
      if (ty > y + h + size / 2) break;
      ctx.fillText(lines[j], tx, ty, elide || ctx.measureText(lines[j]).width < w + size * .7 ? w + .3 : 2600);
    }
  }

  function paint(ctx, model, frame, width, height) {
    const theme = themeIndex();
    const colors = model.colors[theme];
    ctx.setTransform(width / 1200, 0, 0, height / 750, 0, 0);
    ctx.fillStyle = backgrounds[theme];
    ctx.fillRect(0, 0, 1200, 750);
    for (const [x, y, w, h, opId, clip, alpha] of frame) {
      const op = model.ops[opId];
      ctx.save();
      if (clip) for (const area of model.clips[clip]) applyClip(ctx, area);
      if (alpha !== undefined) ctx.globalAlpha = alpha;
      switch (op[0]) {
        case "r": {
          const [, fill, size, outline, radii, paletteStep] = op;
          if (paletteStep > 0) ctx.translate(paletteStep * theme, 0);
          if (fill) {
            ctx.fillStyle = colors[fill];
            if (radii) {
              fillBox(ctx, x, y, w, h, radii);
              ctx.fill();
            } else ctx.fillRect(x, y, w, h);
          }
          if (paletteStep === -1) {
            ctx.save();
            fillBox(ctx, x, y, w, h, radii);
            ctx.clip();
            ctx.fillStyle = "#faf8f5";
            ctx.fillRect(x + w / 2, y, w / 2, h);
            ctx.restore();
          }
          if (outline && size > 0 && size <= Math.min(w,h)) {
            const edge = size / 2;
            const inner = Array.isArray(radii) ? radii.map(r => Math.max(0, r - edge)) : Math.max(0, radii - edge);
            fillBox(ctx, x + edge, y + edge, w - size, h - size, inner);
            ctx.strokeStyle = colors[outline];
            ctx.lineWidth = size;
            ctx.stroke();
          }
          break;
        }
        case "s": {
          const [, ink, blur, spread, radius] = op;
          ctx.shadowColor = colors[ink];
          ctx.shadowBlur = blur * width / 1200;
          ctx.shadowOffsetX = width * 2;
          ctx.fillStyle = "#000";
          fillBox(ctx, x - 2400 - spread, y - spread, w + 2 * spread, h + 2 * spread, radius);
          ctx.fill();
          break;
        }
        case "t": drawLabel(ctx, op, colors, x, y, w, h); break;
        case "i": drawArt(ctx, model, op[1], colors[op[2]], x, y, w, h); break;
        case "p": {
          const [, d, fill, stroke, line, cap, join] = op;
          if (!paths.has(d)) paths.set(d, new Path2D(d));
          const path = paths.get(d);
          ctx.translate(x, y);
          if (fill) {
            ctx.fillStyle = colors[fill];
            ctx.fill(path);
          }
          if (stroke) {
            ctx.lineWidth = line;
            ctx.lineCap = cap;
            ctx.lineJoin = join;
            ctx.strokeStyle = colors[stroke];
            ctx.stroke(path);
          }
          break;
        }
      }
      ctx.restore();
    }
  }

  class Demo {
    constructor(canvas, update) {
      this.canvas = canvas;
      this.ctx = null;
      this.withProgress = !!update;
      this.name = canvas.closest("[data-clip]")?.dataset.clip;
      this.update = update || (() => {});
      this.time = 0;
      this.model = null;
      this.next = 0;
      this.version = 0;
      this.last = null;
      this.isPoster = true;
      this.playing = false;
      this.tick = this.tick.bind(this);
      this.sizeObserver = new ResizeObserver(() => {
        if (!this.model) return;
        if (this.canvas.clientWidth) this.draw(true);
        else if (this.canvas.width > 8) {
          this.canvas.width = 8;
          this.canvas.height = 5;
          this.last = null;
        }
      });
      this.sizeObserver.observe(canvas);
      players.add(this);
    }
    async load(poster, version) {
      const model = await loadScene(this.name);
      if (version !== this.version) return false;
      await prepare(model, "poster");
      if (version !== this.version) return false;
      this.model = model;
      this.canvas.dataset.ready = "true";
      if (!poster && model.files.length > model.posterFiles.length) {
        if (this.isPoster) this.draw(true);
        await prepare(model, "all");
        if (version !== this.version) return false;
      }
      return true;
    }
    fail(error) {
      this.pause();
      this.canvas.dataset.ready = "error";
      this.canvas.dispatchEvent(new Event("demoerror"));
      console.warn("Lumina demo", this.name, error);
    }
    async poster() {
      if (this.playing) return;
      const version = ++this.version;
      this.isPoster = true;
      this.time = 0;
      try {
        if (!this.model && !await this.load(true, version)) return;
        this.draw(true);
      } catch (e) {
        if (version === this.version) this.fail(e);
      }
    }
    async play(start = this.time) {
      this.pause();
      const version = this.version;
      this.playing = true;
      this.time = start;
      try {
        if (!await this.load(false, version)) return;
        this.isPoster = false;
        this.origin = performance.now() - this.time;
        this.canvas.dispatchEvent(new Event("demoplay"));
        this.tick(performance.now());
      } catch (e) {
        if (version === this.version) this.fail(e);
      }
    }
    pause() {
      this.version++;
      clearTimeout(this.timer);
      cancelAnimationFrame(this.next);
      this.playing = false;
    }
    seek(fraction) {
      if (!this.model) return;
      this.time = Math.min(this.model.duration - 1, Math.max(0, this.model.duration * fraction));
      this.origin = performance.now() - this.time;
      this.isPoster = false;
      this.draw(true);
    }
    tick(now) {
      if (!this.playing) return;
      this.time = Math.max(0, now - this.origin) % this.model.duration;
      this.draw(false);
      const next = this.model.sequence[this.index + 1]?.[0] ?? this.model.duration;
      const delay = Math.min(this.withProgress ? 32 : 1000, next - this.time);
      this.timer = setTimeout(() => {
        this.next = requestAnimationFrame(this.tick);
      }, Math.max(0, delay - 10));
    }
    draw(force) {
      if (!this.model || !this.canvas.clientWidth) return;
      const model = this.model;
      let frame = model.poster;
      if (!this.isPoster) {
        const seq = model.sequence;
        let lo = 0, hi = seq.length - 1;
        while (lo < hi) {
          const mid = Math.ceil((lo + hi) / 2);
          if (seq[mid][0] <= this.time) lo = mid;
          else hi = mid - 1;
        }
        this.index = lo;
        frame = seq[lo][1];
      }
      this.update(this.time / model.duration, this.playing);
      if (frame === this.last && !force) return;
      const width = Math.min(3600, Math.max(640, Math.round(this.canvas.clientWidth * devicePixelRatio)));
      const height = Math.round(width * .625);
      if (this.canvas.width !== width || this.canvas.height !== height) {
        this.canvas.width = width;
        this.canvas.height = height;
      }
      this.ctx ||= this.canvas.getContext("2d", {alpha: false});
      paint(this.ctx, model, model.frames[frame], width, height);
      this.last = frame;
    }
    reset(name) {
      this.pause();
      this.name = name;
      this.last = null;
      this.model = null;
      this.isPoster = true;
      this.time = 0;
      this.canvas.removeAttribute("data-ready");
      this.canvas.width = 8;
      this.canvas.height = 5;
    }
  }

  new MutationObserver(() => {
    for (const demo of players) {
      if (demo.model) demo.draw(true);
    }
  }).observe(root, {attributes: true, attributeFilter: ["data-theme"]});
  window.LuminaDemo = Demo;
})();

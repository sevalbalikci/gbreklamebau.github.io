/*
 * Seasonal snow: falling snow over the page, a toggle in the header, and a
 * snow pile on the hero photo that grows over time and can be brushed away.
 *
 * Only from December 1 to January 6 (visitor's local time); outside that
 * window nothing is shown, so nothing has to be removed after the holidays.
 * The on/off choice is a display preference kept in localStorage (key "snow").
 * It never leaves the device, so no cookie consent is needed.
 *
 * Usage:
 *   - Include this file before modern-components.js.
 *   - The header calls gbSnow.mountToggle(container) once it is loaded.
 *   - Any element with [data-snow-cap] (positioned) gets a snow pile on its
 *     top edge.
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------- */
  /* Season and shared on/off state                                          */
  /* ---------------------------------------------------------------------- */

  var STORAGE_KEY = "snow";
  var listeners = [];
  var state; // 'on' | 'off' | null (out of season); undefined = not read yet

  /** December 1 to January 6 (Epiphany), in the visitor's local time. */
  function isSnowSeason(date) {
    date = date || new Date();
    var month = date.getMonth();
    return month === 11 || (month === 0 && date.getDate() <= 6);
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initialState() {
    if (!isSnowSeason()) return null;
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "on" || stored === "off") return stored;
    } catch (e) {
      // Storage blocked: fall through to the default.
    }
    // On by default, unless the visitor asked their device for less motion.
    return prefersReducedMotion() ? "off" : "on";
  }

  function getSnow() {
    if (state === undefined) state = initialState();
    return state;
  }

  function subscribeSnow(listener) {
    listeners.push(listener);
    return function () {
      listeners = listeners.filter(function (l) {
        return l !== listener;
      });
    };
  }

  function toggleSnow() {
    var current = getSnow();
    if (current === null) return;
    state = current === "on" ? "off" : "on";
    try {
      localStorage.setItem(STORAGE_KEY, state);
    } catch (e) {
      // Storage blocked: the choice then applies to this visit only.
    }
    listeners.slice().forEach(function (listener) {
      listener();
    });
  }

  /**
   * Runs start() while the snow is on; start() returns a cleanup function
   * that is called when the snow is turned off.
   */
  function whileOn(start) {
    var stop = null;
    var sync = function () {
      var on = getSnow() === "on";
      if (on && !stop) stop = start() || function () {};
      else if (!on && stop) {
        stop();
        stop = null;
      }
    };
    subscribeSnow(sync);
    sync();
  }

  /* ---------------------------------------------------------------------- */
  /* Toggle button                                                           */
  /* ---------------------------------------------------------------------- */

  var EN = (document.documentElement.lang || "").slice(0, 2) === "en";
  var LABEL_ON = EN ? "Turn snow on" : "Schnee einschalten";
  var LABEL_OFF = EN ? "Turn snow off" : "Schnee ausschalten";
  var SVG_NS = "http://www.w3.org/2000/svg";

  /** Six-armed snow crystal, drawn with strokes so it scales crisply. */
  function crystalIcon() {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "snow-icon");
    var g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("fill", "none");
    g.setAttribute("stroke", "currentColor");
    g.setAttribute("stroke-width", "1.5");
    g.setAttribute("stroke-linecap", "round");
    [0, 60, 120].forEach(function (angle) {
      var arm = document.createElementNS(SVG_NS, "g");
      arm.setAttribute("transform", "rotate(" + angle + " 12 12)");
      ["M12 2v20", "M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"].forEach(
        function (d) {
          var path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", d);
          arm.appendChild(path);
        },
      );
      g.appendChild(arm);
    });
    svg.appendChild(g);
    return svg;
  }

  /** Puts the snow toggle at the start of `container`. Nothing out of season. */
  function mountToggle(container) {
    if (!container || getSnow() === null) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "snow-toggle";
    button.appendChild(crystalIcon());
    button.addEventListener("click", toggleSnow);
    var render = function () {
      var on = getSnow() === "on";
      var label = on ? LABEL_OFF : LABEL_ON;
      button.classList.toggle("snow-toggle--on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.setAttribute("aria-label", label);
      button.title = label;
    };
    render();
    subscribeSnow(render);
    container.insertBefore(button, container.firstChild);
  }

  /* ---------------------------------------------------------------------- */
  /* Falling snow                                                            */
  /* ---------------------------------------------------------------------- */

  /** Flakes per pixel of screen area, and the upper limit. */
  var DENSITY = 1 / 4500;
  var MAX_FLAKES = 380;
  /** A faint navy outline keeps white flakes visible on light backgrounds. */
  var OUTLINE = "rgba(0, 46, 93, 0.18)";
  var FILL = "rgba(255, 255, 255, 0.95)";

  function makeFlake(width, height, anywhere) {
    var crystal = Math.random() < 0.12;
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -10,
      radius: crystal ? 2 + Math.random() * 1.5 : 0.5 + Math.random() * 1.1,
      speed: 0.35 + Math.random() * 0.9,
      drift: 0.3 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      crystal: crystal,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.01,
    };
  }

  function drawCrystal(ctx, flake) {
    ctx.save();
    ctx.translate(flake.x, flake.y);
    ctx.rotate(flake.angle);
    ctx.lineCap = "round";
    var passes = [
      [OUTLINE, 1.6],
      [FILL, 0.7],
    ];
    for (var p = 0; p < passes.length; p++) {
      ctx.strokeStyle = passes[p][0];
      ctx.lineWidth = passes[p][1];
      ctx.beginPath();
      for (var arm = 0; arm < 6; arm++) {
        var a = (arm * Math.PI) / 3;
        var cos = Math.cos(a);
        var sin = Math.sin(a);
        var r = flake.radius;
        ctx.moveTo(0, 0);
        ctx.lineTo(cos * r, sin * r);
        // Small side branch on each arm.
        var bx = cos * r * 0.55;
        var by = sin * r * 0.55;
        var side = r * 0.3;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.7) * side, by + Math.sin(a + 0.7) * side);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.7) * side, by + Math.sin(a - 0.7) * side);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * Falling snow over the page, under the header and banners. It never blocks
   * clicks, pauses while the tab is hidden (requestAnimationFrame does that),
   * and stops completely when turned off.
   */
  function startSnowfall() {
    var canvas = document.createElement("canvas");
    canvas.className = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    document.body.appendChild(canvas);

    var width = 0;
    var height = 0;
    var flakes = [];
    var frame = 0;
    var last = performance.now();

    var resize = function () {
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      var count = Math.min(Math.round(width * height * DENSITY), MAX_FLAKES);
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(makeFlake(width, height, true));
    };

    var tick = function (now) {
      // Same speed at any frame rate; a long pause (hidden tab) counts as one frame.
      var step = Math.min(Math.max(0, now - last) / 16.7, 3);
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < flakes.length; i++) {
        var flake = flakes[i];
        flake.y += flake.speed * step;
        flake.phase += 0.01 * step;
        flake.x += Math.sin(flake.phase) * flake.drift * 0.5 * step;
        flake.angle += flake.spin * step;
        if (flake.y > height + 10) flakes[i] = flake = makeFlake(width, height, false);
        if (flake.x > width + 10) flake.x = -10;
        else if (flake.x < -10) flake.x = width + 10;

        if (flake.crystal) {
          drawCrystal(ctx, flake);
        } else {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius + 0.4, 0, Math.PI * 2);
          ctx.fillStyle = OUTLINE;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fillStyle = FILL;
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(tick);
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return function () {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Snow pile on a photo                                                    */
  /* ---------------------------------------------------------------------- */
  /*
   * The pile is a height map: it is split into thin columns, and each column
   * stores how high its snow reaches (in px, measured up from the photo's top
   * edge; negative = below the edge, over the photo).
   *
   * - The pointer only ever lowers columns from the top, down to the cursor,
   *   so brushing scoops a dip into the surface instead of cutting a hole.
   * - Walls steeper than the angle of repose slide back into the dip, which
   *   gives it soft, rounded edges.
   * - Scooped snow tumbles off as chunks, more of them for more snow.
   * - Columns slowly grow back toward the pile's shape as new snow falls, and
   *   that shape itself grows the longer the visitor stays, up to a maximum.
   */

  /** Seconds of the first build-up, then seconds of slow growth. */
  var BUILD_SECONDS = 9;
  var GROW_SECONDS = 300;
  var PILE_START_KEY = "snow-pile-start";

  /** Mound height at the end of the build-up, and its growth limit per layout. */
  var MOUND_BASE = 24;
  var LAYER_BASE = 8;
  var DRIP_BASE = 11;
  /**
   * How far the pile may grow. The hero photo is fairly narrow, so the mound
   * stays modest; on wide screens it must also fit inside the hero section's
   * 4rem top padding (the section clips overflow). On narrower layouts the
   * hero buttons sit 3rem above the photo.
   */
  var GROWTH = {
    wide: { mound: 1.8, layer: 1.4 },
    narrow: { mound: 1.4, layer: 1.3 },
  };
  /** Same breakpoint as the hero's two-column layout in modern-style.css. */
  var WIDE_QUERY = "(min-width: 1025px)";
  var COLUMN_WIDTH = 2;
  /** Steepest step between neighbouring columns before snow slides (px). */
  var REPOSE = 1.1;
  /** How strongly loose snow evens out each frame: rounds off edges and kinks. */
  var SOFTEN = 0.22;
  /** How fast scooped columns grow back (px per second). */
  var REGROW = 3;
  var BRUSH_RADIUS = 20;
  var MAX_CHUNKS = 45;
  /**
   * Each pile on the page gets its own character (cycled by index), so
   * neighbouring photos look like snow that settled on its own, not a copy:
   * - height: overall size of the mound (relative)
   * - layer: thickness of the layer hanging over the photo (relative)
   * - slope: lean across the width, as if blown by the wind (+ = higher on the right)
   * - taper: share of the width over which the ends round off
   * - lumps / wave: [amplitude, waves across the width, phase] of the mound's
   *   bumps and of the hanging layer's waviness
   * - drips: [position as a share of the width, relative length]
   */
  var PILE_VARIANTS = [
    {
      height: 1,
      layer: 1,
      slope: -0.15,
      taper: 0.1,
      lumps: [
        [0.1, 1.6, 0.4],
        [0.08, 3.4, 1.9],
        [0.03, 6.1, 0.7],
      ],
      wave: [
        [0.15, 4.3, 0.5],
        [0.07, 9.2, 0],
      ],
      drips: [
        [0.15, 0.8],
        [0.33, 0.55],
        [0.63, 1],
        [0.9, 0.7],
      ],
    },
    {
      height: 0.8,
      layer: 0.85,
      slope: 0.4,
      taper: 0.15,
      lumps: [
        [0.06, 1.1, 2.6],
        [0.07, 2.7, 0.3],
        [0.05, 5.3, 4.1],
        [0.025, 8.7, 1.2],
      ],
      wave: [
        [0.12, 3.1, 2.2],
        [0.09, 6.7, 4.0],
      ],
      drips: [
        [0.24, 0.6],
        [0.58, 1.1],
        [0.81, 0.75],
      ],
    },
    {
      // The wide photo below: a long, lower drift with many gentle hills.
      height: 0.9,
      layer: 0.95,
      slope: -0.25,
      taper: 0.06,
      lumps: [
        [0.08, 2.3, 1.4],
        [0.07, 4.6, 3.3],
        [0.04, 9.1, 0.2],
        [0.02, 14.3, 2.5],
      ],
      wave: [
        [0.13, 7.4, 1.1],
        [0.08, 15.2, 3.6],
      ],
      drips: [
        [0.08, 0.7],
        [0.27, 1],
        [0.46, 0.5],
        [0.6, 0.85],
        [0.79, 0.6],
        [0.94, 0.9],
      ],
    },
  ];

  function sines(u, terms) {
    var sum = 0;
    for (var t = 0; t < terms.length; t++) {
      sum += terms[t][0] * Math.sin(Math.PI * 2 * terms[t][1] * u + terms[t][2]);
    }
    return sum;
  }

  /**
   * Seconds since the pile first appeared in this browser tab, so it keeps its
   * size when the visitor comes back to the home page, and keeps growing.
   */
  function pileAge() {
    try {
      var now = Date.now();
      var stored = Number(sessionStorage.getItem(PILE_START_KEY));
      if (stored > 0 && stored <= now) return (now - stored) / 1000;
      sessionStorage.setItem(PILE_START_KEY, String(now));
    } catch (e) {
      // Storage blocked: start fresh on every visit.
    }
    return 0;
  }

  /** Size of the pile at a given age: 0.05 to 1 in the build-up, then up to `max`. */
  function growth(age, max) {
    if (age < BUILD_SECONDS) {
      return 0.05 + 0.95 * (1 - Math.pow(1 - age / BUILD_SECONDS, 3));
    }
    var t = Math.min((age - BUILD_SECONDS) / GROW_SECONDS, 1);
    return 1 + (max - 1) * (1 - Math.pow(1 - t, 2.2));
  }

  /** 0 at the very ends of the pile, rising smoothly to 1 within the outer `taper` share. */
  function endTaper(u, taper) {
    var t = Math.min(Math.min(u, 1 - u) / taper, 1);
    return Math.pow(Math.sin((t * Math.PI) / 2), 0.7);
  }

  /** Softly lumpy, slightly leaning mound shape across the width (u = 0..1), rounded off at both ends. */
  function moundShape(u, v) {
    var lean = 1 + v.slope * (u - 0.5);
    return v.height * lean * (0.82 + sines(u, v.lumps)) * (0.12 + 0.88 * endTaper(u, v.taper));
  }

  /** Thickness of the layer that hangs over the photo, gently wavy, thinner at the ends. */
  function layerShape(u, v) {
    return v.layer * (1 + sines(u, v.wave)) * (0.55 + 0.45 * endTaper(u, v.taper));
  }

  /**
   * Snow settled on the top edge of `host` (a positioned element around the
   * photo). Every pile has its own height map, sized to its own photo, and its
   * own shape from PILE_VARIANTS (picked by `index`, the pile's place on the
   * page). Returns a cleanup function.
   */
  function startSnowPile(host, index) {
    var variant = PILE_VARIANTS[index % PILE_VARIANTS.length];
    var drips = variant.drips;
    var cap = document.createElement("div");
    cap.className = "snow-cap";
    cap.setAttribute("aria-hidden", "true");
    var canvas = document.createElement("canvas");
    canvas.className = "snow-pile";
    var chunkLayer = document.createElement("div");
    chunkLayer.className = "snow-chunks";
    cap.appendChild(canvas);
    cap.appendChild(chunkLayer);
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    host.appendChild(cap);

    var reduceMotion = prefersReducedMotion();
    var wide = window.matchMedia(WIDE_QUERY);
    var startAge = pileAge();
    var startTime = performance.now();

    var width = 0;
    var columns = 0;
    var edge = 0; // y of the photo's top edge in the canvas
    var height = 0;
    var limits = GROWTH.narrow;
    var tops = new Float32Array(0); // snow surface per column, px above the edge
    var smoothed = new Float32Array(0);
    var frame = 0;
    var lastFrame = 0;
    var lastDraw = 0;
    var busyUntil = 0; // keep drawing every frame while snow is moving

    var age = function () {
      return reduceMotion
        ? BUILD_SECONDS
        : startAge + Math.max(0, performance.now() - startTime) / 1000;
    };
    var moundScale = function () {
      return growth(age(), reduceMotion ? 1 : limits.mound);
    };
    var layerScale = function () {
      return growth(age(), reduceMotion ? 1 : limits.layer);
    };
    var target = function (i) {
      return MOUND_BASE * moundScale() * moundShape((i + 0.5) / columns, variant);
    };
    var layer = function (i) {
      return LAYER_BASE * layerScale() * layerShape((i + 0.5) / columns, variant);
    };

    var layout = function () {
      limits = wide.matches ? GROWTH.wide : GROWTH.narrow;
      width = cap.clientWidth;
      var above = Math.ceil(MOUND_BASE * limits.mound + 12);
      var below = Math.ceil((LAYER_BASE * 1.3 + DRIP_BASE) * limits.layer + 6);
      edge = above;
      height = above + below;
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.top = -above + "px";
      canvas.style.height = height + "px";
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      var count = Math.max(2, Math.round(width / COLUMN_WIDTH));
      var old = tops;
      tops = new Float32Array(count);
      smoothed = new Float32Array(count);
      columns = count;
      for (var i = 0; i < count; i++) {
        // Keep the current snow when resizing; start from the target otherwise.
        tops[i] = old.length
          ? old[Math.min(old.length - 1, Math.floor((i / count) * old.length))]
          : target(i);
      }
    };

    var draw = function () {
      ctx.clearRect(0, 0, width, height);
      var step = width / columns;
      var surface = function (i) {
        return edge - Math.max(tops[i], -layer(i));
      };
      var gradient = ctx.createLinearGradient(0, edge - MOUND_BASE * moundScale(), 0, height);
      // Cool greys, to suit the blue brand palette.
      gradient.addColorStop(0, "#ffffff");
      gradient.addColorStop(0.55, "#f5f7fa");
      gradient.addColorStop(1, "#e3e8ef");
      ctx.fillStyle = gradient;

      // Top surface as a smooth curve through the column midpoints, back along the layer's underside.
      ctx.beginPath();
      ctx.moveTo(0, edge + layer(0));
      ctx.lineTo(0, surface(0));
      for (var i = 0; i < columns - 1; i++) {
        var x = (i + 0.5) * step;
        var nextX = (i + 1.5) * step;
        ctx.quadraticCurveTo(x, surface(i), (x + nextX) / 2, (surface(i) + surface(i + 1)) / 2);
      }
      ctx.lineTo(width, surface(columns - 1));
      for (var j = columns - 1; j >= 0; j--) ctx.lineTo((j + 0.5) * step, edge + layer(j));
      ctx.closePath();
      ctx.fill();

      // Drips under the layer, shorter where snow was scooped away above them.
      for (var d = 0; d < drips.length; d++) {
        var k = Math.min(columns - 1, Math.floor(drips[d][0] * columns));
        var full = Math.min(1, Math.max(0, (tops[k] + layer(k)) / (layer(k) + 4)));
        var drop = DRIP_BASE * layerScale() * drips[d][1] * full;
        if (drop < 1.5) continue;
        var dx = (k + 0.5) * step;
        var dy = edge + layer(k) - 1;
        var half = 2.2 + drop * 0.12;
        ctx.beginPath();
        ctx.moveTo(dx - half * 1.8, dy);
        ctx.quadraticCurveTo(dx - half * 0.6, dy + 1, dx - half * 0.5, dy + drop * 0.55);
        ctx.quadraticCurveTo(dx, dy + drop + 1.5, dx + half * 0.5, dy + drop * 0.55);
        ctx.quadraticCurveTo(dx + half * 0.6, dy + 1, dx + half * 1.8, dy);
        ctx.closePath();
        ctx.fill();
      }
    };

    /**
     * Snow slides off walls steeper than the angle of repose, then evens out a
     * little (like loose powder), which rounds the edges of a dip.
     */
    var settle = function () {
      var moved = false;
      var i;
      for (i = 1; i < columns - 1; i++) {
        var a = tops[i - 1];
        var b = tops[i];
        var c = tops[i + 1];
        // Only where the snow was disturbed; untouched snow keeps its shape.
        var disturbed = Math.abs(b - target(i)) > 0.3;
        smoothed[i] = disturbed ? b + SOFTEN * (a + c - 2 * b) : b;
      }
      for (i = 1; i < columns - 1; i++) {
        if (Math.abs(smoothed[i] - tops[i]) > 0.002) moved = true;
        tops[i] = smoothed[i];
      }
      for (var pass = 0; pass < 2; pass++) {
        for (i = 0; i < columns - 1; i++) {
          var p = tops[i];
          var q = tops[i + 1];
          var excess = Math.abs(p - q) - REPOSE;
          if (excess <= 0.01) continue;
          var shift = excess * 0.25;
          if (p > q) {
            tops[i] = p - shift;
            tops[i + 1] = q + shift;
          } else {
            tops[i] = p + shift;
            tops[i + 1] = q - shift;
          }
          moved = true;
        }
      }
      return moved;
    };

    var tick = function (now) {
      frame = 0;
      var dt = Math.min(Math.max(0, now - (lastFrame || now)) / 1000, 0.1);
      lastFrame = now;
      // "changed" means snow is visibly moving (a dip refilling or sliding);
      // following the slow growth of the pile alone does not count.
      var changed = settle();
      for (var i = 0; i < columns; i++) {
        var goal = target(i);
        var top = tops[i];
        if (top < goal) {
          tops[i] = Math.min(goal, top + REGROW * dt);
          if (goal - top > REGROW * dt * 0.5) changed = true;
        } else if (top > goal + 0.5) {
          // Resized to a smaller layout: let it settle down to the new shape.
          tops[i] = Math.max(goal, top - REGROW * 4 * dt);
          changed = true;
        }
      }
      if (changed) busyUntil = now + 300;
      // Moving snow is drawn every frame; slow growth alone ten times a second.
      if (now < busyUntil || now - lastDraw > 100) {
        draw();
        lastDraw = now;
      }
      var growing = age() < BUILD_SECONDS + GROW_SECONDS;
      if (growing || now < busyUntil) frame = requestAnimationFrame(tick);
    };

    var wake = function () {
      if (!frame) {
        lastFrame = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    var addChunks = function (x, y, amount) {
      if (reduceMotion) return;
      var count = Math.min(Math.round(amount / 60), 4);
      for (var n = 0; n < count && chunkLayer.childElementCount < MAX_CHUNKS; n++) {
        var chunk = document.createElement("span");
        var size = 2.5 + Math.random() * 4;
        chunk.className = "snow-chunk";
        chunk.style.left = x + (Math.random() - 0.5) * BRUSH_RADIUS + "px";
        chunk.style.top = y - edge + Math.random() * 4 + "px";
        chunk.style.width = size + "px";
        chunk.style.height = size + "px";
        chunk.style.setProperty("--dx", (Math.random() - 0.5) * 50 + "px");
        chunk.style.setProperty("--dy", 60 + Math.random() * 80 + "px");
        chunk.style.setProperty("--spin", (Math.random() - 0.5) * 360 + "deg");
        chunk.style.animationDuration = 700 + Math.random() * 600 + "ms";
        chunk.addEventListener(
          "animationend",
          function () {
            this.remove();
          },
          { once: true },
        );
        chunkLayer.appendChild(chunk);
      }
    };

    /** Scoop snow off the top, down to a round brush under the pointer. */
    var brush = function (event) {
      var box = canvas.getBoundingClientRect();
      var x = event.clientX - box.left;
      var up = edge - (event.clientY - box.top); // pointer height above the edge
      var step = width / columns;
      var first = Math.max(0, Math.floor((x - BRUSH_RADIUS) / step));
      var last = Math.min(columns - 1, Math.ceil((x + BRUSH_RADIUS) / step));
      var removed = 0;
      var surfaceY = 0;
      for (var i = first; i <= last; i++) {
        var dx = (i + 0.5) * step - x;
        if (Math.abs(dx) >= BRUSH_RADIUS) continue;
        // The lower half of the brush circle: everything above it goes.
        var floor = Math.max(
          up - Math.sqrt(BRUSH_RADIUS * BRUSH_RADIUS - dx * dx) * 0.55,
          -layer(i),
        );
        var top = tops[i];
        if (top <= floor) continue;
        removed += (top - floor) * step;
        surfaceY = Math.max(surfaceY, edge - top);
        tops[i] = floor;
      }
      if (removed > 0) {
        addChunks(x, surfaceY, removed);
        busyUntil = performance.now() + 300;
        wake();
      }
    };

    var onResize = function () {
      layout();
      draw();
      wake();
    };

    layout();
    draw();
    wake();
    window.addEventListener("resize", onResize);
    canvas.addEventListener("pointermove", brush);
    canvas.addEventListener("pointerdown", brush);
    return function () {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      cap.remove();
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Start                                                                   */
  /* ---------------------------------------------------------------------- */

  function init() {
    if (getSnow() === null) return;
    whileOn(startSnowfall);
    var hosts = document.querySelectorAll("[data-snow-cap]");
    Array.prototype.forEach.call(hosts, function (host, index) {
      whileOn(function () {
        return startSnowPile(host, index);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.gbSnow = { mountToggle: mountToggle, isSnowSeason: isSnowSeason };
})();

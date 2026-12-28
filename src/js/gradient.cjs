/* Layered radial gradients, the OpenAI method:
   several ellipses, each a radialGradient with its own focal point,
   scale, rotation and translation. No dependencies. */
(function (factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") {
    window.seven23Gradient = api;
    api.paint(true);
  }
})(function () {
  var PALETTE = [
    "#1e88e5",
    "#0097a7",
    "#43a047",
    "#ef6c00",
    "#5c6bc0",
    "#c2185b",
    "#607d8b",
    "#795548",
  ];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Colors that stay clear when they overlap: the main one, a neighbor, an accent. */
  var SETS = [
    ["#1e88e5", "#5c6bc0", "#0097a7"],
    ["#0097a7", "#1e88e5", "#43a047"],
    ["#5c6bc0", "#1e88e5", "#ef6c00"],
    ["#43a047", "#0097a7", "#1e88e5"],
  ];

  /* Five blooms, so the color reaches every corner. The drawing stretches with its
     box, because it is wide on a computer and tall on a phone. The home page opens
     and closes with the same set of colors. */
  function renderBlooms(opts) {
    var rand = mulberry32(opts.seed >>> 0);
    var set = SETS[(opts.set === undefined ? opts.seed : opts.set) % SETS.length];
    var strong = opts.mode === "hero" ? 1.12 : 1;
    var move = function (value) { return (value + (rand() - 0.5) * 16).toFixed(1); };
    var blooms = [
      { x: move(90), y: move(6), r: 74, color: set[0], peak: 0.62 },
      { x: move(4), y: move(24), r: 62, color: set[1], peak: 0.48 },
      { x: move(100), y: move(74), r: 58, color: set[2], peak: 0.54 },
      { x: move(46), y: move(104), r: 62, color: set[0], peak: 0.52 },
      { x: move(0), y: move(98), r: 52, color: set[2], peak: 0.5 },
    ];
    var defs = "";
    var shapes = "";
    blooms.forEach(function (bloom, i) {
      var gid = opts.id + "-" + i;
      defs +=
        '<radialGradient id="' + gid + '" gradientUnits="userSpaceOnUse" cx="' + bloom.x + '" cy="' + bloom.y + '" r="' + bloom.r + '">' +
        [[0, 1], [30, 0.66], [60, 0.24], [82, 0.06], [100, 0]].map(function (stop) {
          return '<stop offset="' + stop[0] + '%" stop-color="' + bloom.color + '" stop-opacity="' + (bloom.peak * strong * stop[1]).toFixed(3) + '"/>';
        }).join("") +
        "</radialGradient>";
      shapes += '<rect x="-20" y="-20" width="140" height="140" fill="url(#' + gid + ')"/>';
    });
    return (
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" focusable="false">' +
      '<rect width="100" height="100" fill="#ffffff"/><defs>' + defs + "</defs>" +
      '<g class="grad-layers' + (opts.drift ? " grad-drift" : "") + '">' + shapes + "</g></svg>"
    );
  }

  function renderSvg(options) {
    var opts = options || {};
    if (opts.mode === "hero" || opts.mode === "footer") return renderBlooms(opts);
    var rand = mulberry32(opts.seed >>> 0);
    var colors = opts.colors && opts.colors.length ? opts.colors : PALETTE;
    var count = 4;
    var peak = 0.26;
    var blur = 5;
    var defs = "";
    var shapes = "";
    var i;
    defs +=
      '<filter id="' + opts.id + '-blur" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur stdDeviation="' + blur + '"/>' +
      "</filter>";
    for (i = 0; i < count; i += 1) {
      var color = colors[Math.floor(rand() * colors.length)];
      var cx = (rand() * 100).toFixed(1);
      var cy = (rand() * 100).toFixed(1);
      var fx = (20 + rand() * 60).toFixed(1);
      var fy = (20 + rand() * 60).toFixed(1);
      var radius = (90 + rand() * 70).toFixed(1);
      var rot = ((rand() - 0.5) * 50).toFixed(1);
      var sx = (1.1 + rand() * 0.9).toFixed(2);
      var sy = (0.85 + rand() * 0.8).toFixed(2);
      var tx = ((rand() - 0.5) * 16).toFixed(1);
      var ty = ((rand() - 0.5) * 16).toFixed(1);
      var gid = opts.id + "-" + i;
      var a0 = peak * (0.55 + rand() * 0.45);
      defs +=
        '<radialGradient id="' + gid + '" cx="' + cx + '%" cy="' + cy +
        '%" r="' + radius + '%" fx="' + fx + '%" fy="' + fy + '%">' +
        '<stop offset="0%" stop-color="' + color + '" stop-opacity="' + a0.toFixed(2) + '"/>' +
        '<stop offset="32%" stop-color="' + color + '" stop-opacity="' + (a0 * 0.45).toFixed(2) + '"/>' +
        '<stop offset="68%" stop-color="' + color + '" stop-opacity="' + (a0 * 0.12).toFixed(2) + '"/>' +
        '<stop offset="100%" stop-color="' + color + '" stop-opacity="0"/>' +
        "</radialGradient>";
      shapes +=
        '<g transform="translate(' + tx + " " + ty + ") rotate(" + rot +
        " 50 50) scale(" + sx + " " + sy + ')">' +
        '<ellipse cx="50" cy="50" rx="78" ry="62" fill="url(#' + gid + ')"/>' +
        "</g>";
    }
    var drift = opts.drift ? " grad-drift" : "";
    return (
      '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">' +
      '<rect width="100" height="100" fill="#ffffff"/>' +
      "<defs>" + defs + "</defs>" +
      '<g class="grad-layers' + drift + '" filter="url(#' + opts.id + '-blur)">' + shapes + "</g></svg>"
    );
  }

  function paint(randomize) {
    if (typeof document === "undefined") return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = document.querySelectorAll("[data-grad]");
    var set = randomize ? Math.floor(Math.random() * SETS.length) : undefined;
    var n;
    for (n = 0; n < nodes.length; n += 1) {
      var el = nodes[n];
      var mode = el.getAttribute("data-grad") || "soft";
      var raw = el.getAttribute("data-colors") || "";
      var colors = raw.split(",").map(function (item) { return item.trim(); }).filter(Boolean);
      var seed = randomize
        ? ((Date.now() + n * 997) ^ (Math.floor(Math.random() * 0xffffffff))) >>> 0
        : Number(el.getAttribute("data-seed")) || 1;
      var svg = renderSvg({
        id: "g" + n + seed.toString(36),
        seed: seed,
        mode: mode,
        set: set,
        colors: colors,
        drift: mode === "hero" && !reduce,
      });
      var current = el.querySelector("svg");
      if (current) current.outerHTML = svg;
      else el.insertAdjacentHTML("beforeend", svg);
    }
  }

  return { renderSvg: renderSvg, paint: paint, palette: PALETTE };
});

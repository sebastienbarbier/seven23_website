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

  function renderSvg(options) {
    var opts = options || {};
    var rand = mulberry32(opts.seed >>> 0);
    var colors = opts.colors && opts.colors.length ? opts.colors : PALETTE;
    var hero = opts.mode === "hero";
    var count = hero ? 6 : 3;
    var peak = hero ? 0.78 : 0.32;
    var defs = "";
    var shapes = "";
    var i;
    for (i = 0; i < count; i += 1) {
      var color = colors[Math.floor(rand() * colors.length)];
      var cx = (12 + rand() * 76).toFixed(1);
      var cy = (8 + rand() * 84).toFixed(1);
      var fx = (rand() * 100).toFixed(1);
      var fy = (rand() * 100).toFixed(1);
      var radius = (32 + rand() * 46).toFixed(1);
      var rot = ((rand() - 0.5) * 80).toFixed(1);
      var sx = (0.8 + rand() * 1.05).toFixed(2);
      var sy = (0.5 + rand() * 1.05).toFixed(2);
      var tx = ((rand() - 0.5) * 28).toFixed(1);
      var ty = ((rand() - 0.5) * 28).toFixed(1);
      var gid = opts.id + "-" + i;
      var a0 = peak * (0.62 + rand() * 0.38);
      defs +=
        '<radialGradient id="' + gid + '" cx="' + cx + '%" cy="' + cy +
        '%" r="' + radius + '%" fx="' + fx + '%" fy="' + fy + '%">' +
        '<stop offset="0%" stop-color="' + color + '" stop-opacity="' + a0.toFixed(2) + '"/>' +
        '<stop offset="58%" stop-color="' + color + '" stop-opacity="' + (a0 * 0.42).toFixed(2) + '"/>' +
        '<stop offset="100%" stop-color="' + color + '" stop-opacity="0"/>' +
        "</radialGradient>";
      shapes +=
        '<g transform="translate(' + tx + " " + ty + ") rotate(" + rot +
        " 50 50) scale(" + sx + " " + sy + ')">' +
        '<ellipse cx="50" cy="50" rx="46" ry="34" fill="url(#' + gid + ')"/>' +
        "</g>";
    }
    var drift = opts.drift ? " grad-drift" : "";
    return (
      '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">' +
      '<rect width="100" height="100" fill="#ffffff"/>' +
      "<defs>" + defs + "</defs>" +
      '<g class="grad-layers' + drift + '">' + shapes + "</g></svg>"
    );
  }

  function paint(randomize) {
    if (typeof document === "undefined") return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = document.querySelectorAll("[data-grad]");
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

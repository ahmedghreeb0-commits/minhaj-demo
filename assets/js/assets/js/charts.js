/* رسوم بيانية بسيطة بـ SVG، بدون أي مكتبات خارجية */
(function () {
  'use strict';

  var uid = 0;

  function esc(s) { return String(s); }

  function barChart(opts) {
    var data = opts.data || [];
    var w = opts.width || 520, h = opts.height || 200;
    var padB = 26, padT = 12, padS = 8;
    var max = opts.max || Math.max.apply(null, data.map(function (d) { return d.value; }).concat([1]));
    var n = data.length || 1;
    var gap = 14;
    var bw = (w - padS * 2 - gap * (n - 1)) / n;
    var out = ['<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" role="img">'];
    // grid
    for (var g = 0; g <= 4; g++) {
      var y = padT + ((h - padT - padB) / 4) * g;
      out.push('<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '" class="chart-grid"/>');
    }
    data.forEach(function (d, i) {
      var bh = Math.max(3, ((h - padT - padB) * d.value) / max);
      var x = padS + i * (bw + gap);
      var y2 = h - padB;
      var y1 = y2 - bh;
      out.push('<rect x="' + x + '" y="' + y1 + '" width="' + bw + '" height="' + bh + '" rx="' + Math.min(8, bw / 2) + '" class="chart-bar" style="animation-delay:' + (i * 60) + 'ms"' + (d.color ? ' fill="' + d.color + '"' : '') + '></rect>');
      if (opts.showValues) {
        out.push('<text x="' + (x + bw / 2) + '" y="' + (y1 - 7) + '" class="chart-val">' + d.value + '</text>');
      }
      out.push('<text x="' + (x + bw / 2) + '" y="' + (h - 7) + '" class="chart-label">' + esc(d.label) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  function lineChart(opts) {
    var data = opts.data || [];
    var w = opts.width || 520, h = opts.height || 190;
    var padB = 24, padT = 14, padS = 6, padE = 6;
    var vals = data.map(function (d) { return d.value; });
    var min = Math.min.apply(null, vals) - 6;
    var max = Math.max.apply(null, vals) + 6;
    if (max - min < 10) { max = min + 10; }
    var n = data.length || 1;
    var id = 'grad' + (++uid);
    function px(i) { return padS + ((w - padS - padE) * i) / Math.max(1, n - 1); }
    function py(v) { return padT + (h - padT - padB) * (1 - (v - min) / (max - min)); }
    var pts = data.map(function (d, i) { return [px(i), py(d.value)]; });
    var path = '';
    pts.forEach(function (p, i) {
      if (i === 0) { path += 'M' + p[0] + ' ' + p[1]; return; }
      var prev = pts[i - 1];
      var cx = (prev[0] + p[0]) / 2;
      path += ' C' + cx + ' ' + prev[1] + ' ' + cx + ' ' + p[1] + ' ' + p[0] + ' ' + p[1];
    });
    var area = path + ' L' + pts[pts.length - 1][0] + ' ' + (h - padB) + ' L' + pts[0][0] + ' ' + (h - padB) + ' Z';
    var out = ['<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" role="img">'];
    out.push('<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--brand)" stop-opacity=".22"/><stop offset="100%" stop-color="var(--brand)" stop-opacity="0"/></linearGradient></defs>');
    for (var g = 0; g <= 3; g++) {
      var gy = padT + ((h - padT - padB) / 3) * g;
      out.push('<line x1="0" y1="' + gy + '" x2="' + w + '" y2="' + gy + '" class="chart-grid"/>');
    }
    out.push('<path d="' + area + '" fill="url(#' + id + ')"/>');
    out.push('<path d="' + path + '" class="chart-line"/>');
    pts.forEach(function (p, i) {
      out.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" class="chart-dot"/>');
      out.push('<text x="' + p[0] + '" y="' + (h - 6) + '" class="chart-label">' + esc(data[i].label) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  function donut(opts) {
    var segs = opts.segments || [];
    var size = opts.size || 180;
    var thick = opts.thickness || 18;
    var r = (size - thick) / 2;
    var c = size / 2;
    var circ = 2 * Math.PI * r;
    var total = segs.reduce(function (s, x) { return s + x.value; }, 0) || 1;
    var offset = 0;
    var out = ['<svg class="donut" viewBox="0 0 ' + size + ' ' + size + '" role="img">'];
    out.push('<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="var(--ring-track)" stroke-width="' + thick + '"/>');
    segs.forEach(function (s) {
      var len = (s.value / total) * circ;
      out.push('<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="' + thick + '" stroke-linecap="round" stroke-dasharray="' + Math.max(0, len - 4) + ' ' + circ + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 ' + c + ' ' + c + ')" class="donut-seg"/>');
      offset += len;
    });
    if (opts.centerLabel) {
      out.push('<text x="' + c + '" y="' + (c - 2) + '" text-anchor="middle" class="donut-center">' + opts.centerLabel + '</text>');
    }
    if (opts.centerSub) {
      out.push('<text x="' + c + '" y="' + (c + 20) + '" text-anchor="middle" class="donut-sub">' + opts.centerSub + '</text>');
    }
    out.push('</svg>');
    return out.join('');
  }

  function ring(pct, size, thick, color) {
    size = size || 96; thick = thick || 9;
    var r = (size - thick) / 2, c = size / 2, circ = 2 * Math.PI * r;
    var len = (Math.min(100, Math.max(0, pct)) / 100) * circ;
    var col = color || 'var(--brand)';
    return '<svg class="ring" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="var(--ring-track)" stroke-width="' + thick + '"/>' +
      '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="' + thick + '" stroke-linecap="round" stroke-dasharray="' + len + ' ' + circ + '" transform="rotate(-90 ' + c + ' ' + c + ')" class="ring-fill"/>' +
      '<text x="' + c + '" y="' + (c + 6) + '" text-anchor="middle" class="ring-text">' + pct + '%</text>' +
      '</svg>';
  }

  function spark(values, color) {
    var w = 92, h = 32, pad = 3;
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    var span = max - min || 1;
    var pts = values.map(function (v, i) {
      return [pad + ((w - pad * 2) * i) / (values.length - 1), pad + (h - pad * 2) * (1 - (v - min) / span)];
    });
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '"><path d="' + d + '" fill="none" stroke="' + (color || 'var(--brand)') + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  window.Charts = { barChart: barChart, lineChart: lineChart, donut: donut, ring: ring, spark: spark };
})();

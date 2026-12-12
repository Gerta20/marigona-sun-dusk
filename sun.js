/* Marigona Sun · 24 hours: the neighbourhood lit by the real sun path at 42.6226 N, 21.2025 E */
(function () {
  'use strict';
  var d = document, w = window;
  /* texts for this page: [en, de]; Albanian is read from the page by night.js */
  w.MS_EXTRA = {
    sp_eb: ['24 hours at Marigona Sun', '24 Stunden in Marigona Sun'],
    sp_p: ['Choose an hour and see how the sun lights the neighbourhood, from dawn to night. Sunrise and sunset are calculated for the exact location of Marigona Sun.', 'Wählen Sie eine Stunde und sehen Sie, wie die Sonne das Viertel beleuchtet, vom Morgen bis in die Nacht. Auf- und Untergang sind für den genauen Standort von Marigona Sun berechnet.'],
    sp_alt: ['The Marigona Sun neighbourhood from the air', 'Das Viertel Marigona Sun aus der Luft'],
    sp_range: ['Time of day', 'Tageszeit'], sp_date: ['Date', 'Datum'],
    sp_today: ['Today', 'Heute'], sp_summer: ['21 June', '21. Juni'], sp_winter: ['21 December', '21. Dezember'],
    sp_play: ['Play the day', 'Tag abspielen'], sp_now: ['Now', 'Jetzt'],
    sp_rise: ['Sunrise', 'Sonnenaufgang'], sp_set: ['Sunset', 'Sonnenuntergang'], sp_len: ['Daylight', 'Tageslänge'], sp_alt2: ['Sun height', 'Sonnenhöhe'],
    sp_end: ['The neighbourhood faces west, over Prishtina. Evenings here keep the last light of the day.', 'Das Viertel blickt nach Westen über Prishtina. Die Abende hier behalten das letzte Licht des Tages.'],
    sp_back: ['Back to the home page', 'Zurück zur Startseite']
  };
  var PH = {
    night: ['Nata', 'Night', 'Nacht'], dawn: ['Agimi', 'Dawn', 'Morgendämmerung'], dusk: ['Muzgu', 'Dusk', 'Abenddämmerung'],
    early: ['Drita e parë', 'First light', 'Erstes Licht'], golden: ['Ora e artë', 'Golden hour', 'Goldene Stunde'],
    morning: ['Mëngjesi', 'Morning', 'Vormittag'], noon: ['Mesdita', 'Midday', 'Mittag'], afternoon: ['Pasditja', 'Afternoon', 'Nachmittag'],
    h: ['orë', 'h', 'Std.'], play: ['Luaj ditën', 'Play the day', 'Tag abspielen'], pause: ['Ndalo', 'Pause', 'Pause']
  };

  var LAT = 42.6226, LON = 21.2025, R = Math.PI / 180, TZ = 'Europe/Belgrade';
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L = 0, date = null, minute = 720, curve = [], rise = null, set = null, playing = false, raf = 0;
  var $ = function (id) { return d.getElementById(id); };

  /* today's date and time in Prishtina */
  function local() {
    var p = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { y: +p.year, m: +p.month, d: +p.day, min: (+p.hour % 24) * 60 + +p.minute };
    } catch (e) { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), min: n.getHours() * 60 + n.getMinutes() }; }
  }
  /* hours ahead of UTC in Prishtina on that date (1 in winter, 2 in summer) */
  function tzOffset(y, m, dd) {
    try {
      var t = new Date(Date.UTC(y, m - 1, dd, 12));
      var h = +new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).format(t);
      return h - 12;
    } catch (e) { return (m > 3 && m < 11) ? 2 : 1; }
  }
  /* sun altitude in degrees for a clock minute on a date */
  function altitude(dt, min) {
    var N = Math.round((Date.UTC(dt.y, dt.m - 1, dt.d) - Date.UTC(dt.y, 0, 0)) / 864e5);
    var dec = 23.44 * Math.sin(R * 360 / 365 * (284 + N));
    var B = R * 360 / 364 * (N - 81);
    var eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var solar = min + eot + 4 * LON - 60 * dt.tz;
    var H = solar / 4 - 180;
    var s = Math.sin(LAT * R) * Math.sin(dec * R) + Math.cos(LAT * R) * Math.cos(dec * R) * Math.cos(H * R);
    return { alt: Math.asin(s) / R, H: H };
  }
  function hm(min) { min = Math.round(min); return ('0' + Math.floor(min / 60) % 24).slice(-2) + ':' + ('0' + min % 60).slice(-2); }
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function setDate(key) {
    var t = local(), y = t.y, m = t.m, dd = t.d;
    if (key !== 'today') { m = +key.slice(0, 2); dd = +key.slice(3); }
    date = { y: y, m: m, d: dd, tz: tzOffset(y, m, dd) };
    curve = []; rise = set = null;
    for (var i = 0; i <= 1440; i++) {
      var a = altitude(date, i).alt; curve.push(a);
      if (i && curve[i - 1] < -0.833 && a >= -0.833) rise = i;
      if (i && curve[i - 1] >= -0.833 && a < -0.833) set = i;
    }
    var pts = [], up = [];
    for (var k = 0; k <= 1440; k += 10) pts.push((k / 1440 * 1000).toFixed(1) + ' ' + y2(curve[k]).toFixed(1));
    $('cdim').setAttribute('d', 'M' + pts.join(' L'));
    $('cup').setAttribute('d', 'M' + pts.join(' L'));
    ['mrise', 'mset'].forEach(function (id, j) {
      var v = j ? set : rise; var x = v == null ? -10 : v / 1440 * 1000;
      $(id).setAttribute('x1', x); $(id).setAttribute('x2', x);
    });
    $('frise').textContent = rise == null ? '—' : hm(rise);
    $('fset').textContent = set == null ? '—' : hm(set);
    facts();
  }
  function y2(a) { return 100 - clamp(a, -70, 70) * 1.4; }
  function facts() {
    if (rise == null || set == null) { $('flen').textContent = '—'; return; }
    var len = set - rise; $('flen').textContent = Math.floor(len / 60) + ' ' + PH.h[L] + ' ' + ('0' + len % 60).slice(-2) + ' min';
  }

  function phase(a, H) {
    if (a < -6) return 'night';
    if (a < 0) return H < 0 ? 'dawn' : 'dusk';
    if (a < 8) return H < 0 ? 'early' : 'golden';
    if (Math.abs(H) < 22) return 'noon';
    return H < 0 ? 'morning' : 'afternoon';
  }

  function render() {
    var s = altitude(date, minute), a = s.alt;
    var night = clamp((4 - a) / 12, 0, 1);                      /* lights fade in from 4° above to 8° below the horizon */
    var warm = clamp((14 - a) / 14, 0, 1) * clamp((a + 6) / 6, 0, 1); /* low sun: warm light */
    var blue = clamp(1 - Math.abs(a + 4) / 6, 0, 1);            /* blue hour around 4° below */
    var bright = 0.5 + 0.5 * clamp(a / 22, 0, 1);
    $('sday').style.filter = 'brightness(' + bright.toFixed(3) + ') saturate(' + (0.85 + 0.35 * warm).toFixed(3) + ') sepia(' + (0.38 * warm).toFixed(3) + ')';
    $('swarm').style.opacity = (0.75 * warm).toFixed(3);
    $('sblush').style.opacity = (0.3 * warm).toFixed(3);
    $('sblue').style.opacity = (0.55 * blue * (1 - night * 0.6)).toFixed(3);
    $('snight').style.opacity = night.toFixed(3);
    $('stime').textContent = hm(minute);
    $('sphase').textContent = PH[phase(a, s.H)][L];
    $('falt').textContent = Math.round(a) + '°';
    var x = minute / 1440 * 1000, y = y2(a);
    ['sd', 'sh'].forEach(function (id) { $(id).setAttribute('cx', x.toFixed(1)); $(id).setAttribute('cy', y.toFixed(1)); });
    $('sd').classList.toggle('below', a < -0.833); $('sh').classList.toggle('below', a < -0.833);
    $('nowl').setAttribute('x1', x.toFixed(1)); $('nowl').setAttribute('x2', x.toFixed(1));
    $('srange').value = Math.round(minute);
    $('srange').setAttribute('aria-valuetext', hm(minute) + ', ' + PH[phase(a, s.H)][L]);
  }

  function go(to, ms) {
    cancelAnimationFrame(raf);
    if (reduce || !ms) { minute = to; render(); return; }
    var from = minute, t0 = null;
    (function step(ts) {
      if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / ms), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      minute = from + (to - from) * e; render(); if (p < 1) raf = requestAnimationFrame(step);
    })(performance.now());
  }
  function setPlay(on) {
    playing = on; var b = $('splay'); b.setAttribute('aria-pressed', String(on));
    b.firstChild.textContent = on ? PH.pause[L] : PH.play[L];
    cancelAnimationFrame(raf);
    if (!on) return;
    var last = null;
    (function step(ts) {
      if (!playing) return;
      if (last != null) { minute = (minute + (ts - last) / 1000 * 110) % 1440; render(); }  /* a full day in about 13 s */
      last = ts; raf = requestAnimationFrame(step);
    })(performance.now());
  }

  var started = false;
  d.addEventListener('ms-lang', function (e) {
    L = e.detail || 0;
    if (!started) { started = true; init(); return; }
    facts(); render(); setPlay(playing);
  });

  function init() {
    setDate('today');
    var now = local().min;
    minute = rise != null ? rise : 360; render();
    w.addEventListener('load', function () { go(now, 2600); });
    if (d.readyState === 'complete') go(now, 2600);

    $('srange').addEventListener('input', function () { setPlay(false); cancelAnimationFrame(raf); minute = +this.value; render(); });
    $('splay').addEventListener('click', function () { setPlay(!playing); });
    $('snow').addEventListener('click', function () { setPlay(false); selectDay('today'); go(local().min, 900); });
    function selectDay(k) {
      Array.prototype.forEach.call(d.querySelectorAll('[data-day]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-day') === k)); });
      setDate(k); render();
    }
    Array.prototype.forEach.call(d.querySelectorAll('[data-day]'), function (b) {
      b.addEventListener('click', function () { selectDay(b.getAttribute('data-day')); });
    });
  }
})();

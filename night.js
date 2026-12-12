/* Marigona Sun · Dusk edition */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = w.matchMedia('(pointer: fine)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var WA = '38348226111', MAIL = 'belong@marigonasun.com';

  /* ---------- texts: [en, de]; Albanian is read from the page ---------- */
  var T = {
    skip: ['Skip to content', 'Zum Inhalt'], navl: ['Main', 'Hauptmenü'], lang: ['Language', 'Sprache'], menu: ['Menu', 'Menü'],
    cta_s: ['Book a visit', 'Besuch buchen'], cta: ['Book a visit', 'Besuch buchen'],
    n1: ['Houses', 'Häuser'], n2: ['Life', 'Leben'], n3: ['Location', 'Lage'], n4: ['Concept', 'Konzept'], n5: ['24 hours', '24 Stunden'],
    h_p: ['157 houses on 10 hectares, facing the sunset over Prishtina.', '157 Häuser auf 10 Hektar, mit Blick in den Sonnenuntergang über Prishtina.'],
    sun_link: ['See the neighbourhood through the day', 'Das Viertel im Lauf des Tages ansehen'],
    viz: ['Visualisation', 'Visualisierung'], slides: ['Photos', 'Fotos'],
    h_eb: ['Prishtina · 801 m', 'Prishtina · 801 m'],
    h1a: ['Where the day', 'Wo der Tag'], h1b: ['ends <em>most beautifully.</em>', '<em>am schönsten</em> endet.'],
    see: ['See the houses', 'Häuser ansehen'],
    sun_eb: ['Sunset today', 'Sonnenuntergang heute'], sun_eb2: ['The sun set at', 'Sonnenuntergang war um'], rise: ['Sunrise', 'Aufgang'],
    m_eb: ['Marigona Sun', 'Marigona Sun'], m1: ['Light', 'Licht'], m2: [', air', ', Luft'], m3: [' and calm', ' und Ruhe'],
    m4: ['801 metres above Prishtina, facing the sunset.', '801 Meter über Prishtina, mit Blick in den Sonnenuntergang.'],
    m5: ['157 houses on 10 hectares, in a quiet, gated neighbourhood above the city. Seven house types, designed around light.', '157 Häuser auf 10 Hektar, in einem ruhigen, geschlossenen Viertel über der Stadt. Sieben Haustypen, rund um das Licht geplant.'],
    cat: ['Download the catalogue', 'Katalog herunterladen'],
    s1: ['Above sea level', 'Über dem Meer'], s2: ['Houses', 'Häuser'], s3: ['Area', 'Fläche'], s4: ['House types', 'Haustypen'],
    hx_h: ['7 suns of <em>happiness</em>', '7 Sonnen des <em>Glücks</em>'],
    l_solene: ['Compact yet dynamic, opening onto gardens and views to enjoy.', 'Kompakt und doch dynamisch, offen zu Gärten und Ausblicken.'],
    l_solara: ['A green roof, daylight even on the lower level, and room for a private pool.', 'Ein grünes Dach, Tageslicht auch im Untergeschoss und Platz für einen privaten Pool.'],
    l_kalinda: ['Four levels at the highest point, with an open view over Prishtina.', 'Vier Ebenen am höchsten Punkt, mit freiem Blick über Prishtina.'],
    l_cyra: ['Designed over three levels, with tall light galleries linking the floors.', 'Auf drei Ebenen geplant, mit hohen Lichtgalerien, die die Etagen verbinden.'],
    l_aelia: ['Discreet and refined under a green roof, stretched out along its garden.', 'Diskret und raffiniert unter einem grünen Dach, ausgestreckt entlang des Gartens.'],
    l_sunniva: ['Three levels filled with daylight, where inside and outside become one.', 'Drei lichtdurchflutete Ebenen, auf denen Innen und Außen verschmelzen.'],
    l_ravi: ['Three levels where light brings every room to life, with generous bedrooms.', 'Drei Ebenen, auf denen Licht jeden Raum belebt, mit großzügigen Schlafzimmern.'],
    hx_end: ['Seven houses, one neighbourhood. Each designed around light.', 'Sieben Häuser, ein Viertel. Jedes rund um das Licht geplant.'],
    dn_eb: ['Masterplan', 'Masterplan'], dn_h: ['From day <em>to night.</em>', 'Vom Tag <em>in die Nacht.</em>'],
    dn_p: ['When night falls, the neighbourhood lights up softly.', 'Wenn die Nacht kommt, leuchtet das Viertel sanft auf.'],
    day: ['Day', 'Tag'], night: ['Night', 'Nacht'], cmp: ['Compare day and night', 'Tag und Nacht vergleichen'],
    lf_h: ['Harmony and luxury <em>in every step.</em>', 'Harmonie und Luxus <em>bei jedem Schritt.</em>'],
    lf_p: ['Evenings last longer here: wide terraces, warm light inside and the city lighting up below.', 'Abende dauern hier länger: weite Terrassen, warmes Licht im Haus und die Stadt, die unten aufleuchtet.'],
    t1: ['Sunset', 'Abend'], t2: ['Night', 'Nacht'],
    lc_h: ['Close to the city. <em>Above its noise.</em>', 'Nah an der Stadt. <em>Über ihrem Lärm.</em>'],
    lc_p: ['South-east of Prishtina, near Lake Badovc and Gërmia Park.', 'Südöstlich von Prishtina, nahe dem Badovc-See und dem Gërmia-Park.'],
    d1: ['Court Complex', 'Gerichtskomplex'], d2: ['Lake Badovc', 'Badovc-See'], d3: ['University Clinical Centre', 'Universitätsklinikum'], d4: ['Gërmia Park', 'Gërmia-Park'],
    maps: ['Open in Google Maps', 'In Google Maps öffnen'],
    ws_h: ['One seed, <em>one wish.</em>', 'Ein Samen, <em>ein Wunsch.</em>'],
    ws_p: ['The dandelion: its flower head looks like the sun.', 'Der Löwenzahn: Sein Blütenkopf sieht aus wie die Sonne.'],
    f_h2: ['Book <em>your appointment.</em>', 'Vereinbaren Sie <em>Ihren Termin.</em>'],
    v1: ['Security', 'Sicherheit'], v1p: ['A gated neighbourhood, quiet streets.', 'Ein geschlossenes Viertel, ruhige Straßen.'],
    v2: ['Harmony', 'Harmonie'], v2p: ['Architecture shaped to the hill.', 'Architektur, die sich dem Hügel anpasst.'],
    v3: ['Wholeness', 'Ganzheit'], v3p: ['Everything you need, inside the neighbourhood.', 'Alles, was Sie brauchen, im Viertel.'],
    v4: ['Growth', 'Wachstum'], v4p: ['A neighbourhood that grows every day.', 'Ein Viertel, das jeden Tag wächst.'],
    f_eb: ['Private viewing', 'Privater Besuch'], f_h: ['Let’s talk, <em>in your own time.</em>', 'Sprechen wir, <em>wann es Ihnen passt.</em>'],
    wa: ['Write on WhatsApp', 'Auf WhatsApp schreiben'], foot: ['Footer', 'Fußzeile'],
    viz_note: ['All images are visualisations.', 'Alle Bilder sind Visualisierungen.'],
    close: ['Close', 'Schließen'], vz_h: ['Book a visit', 'Besuch buchen'],
    fn: ['Name', 'Name'], fp: ['Phone', 'Telefon'], fe: ['Email', 'E-Mail'], fx: ['Notes', 'Notizen'],
    send_wa: ['Send on WhatsApp', 'Per WhatsApp senden'], send_mail: ['Send by email', 'Per E-Mail senden'],
    ck: ['We only use necessary cookies, for your language and choices.', 'Wir verwenden nur notwendige Cookies, für Ihre Sprache und Auswahl.'],
    ck_no: ['Decline', 'Ablehnen'], ck_ok: ['Accept', 'Akzeptieren'],
    a1: ['The Sunniva house at dusk, lights on', 'Das Haus Sunniva in der Dämmerung, beleuchtet'],
    a2: ['A pool and cypress in front of a house at dusk', 'Pool und Zypresse vor einem Haus in der Dämmerung'],
    a3: ['The Ravi house at night, its pool lit', 'Das Haus Ravi bei Nacht, mit beleuchtetem Pool'],
    a4: ['A house in Marigona Sun at dusk', 'Ein Haus in Marigona Sun in der Dämmerung'],
    a5: ['The Marigona Sun masterplan at night', 'Der Masterplan von Marigona Sun bei Nacht'],
    a6: ['The Marigona Sun masterplan by day', 'Der Masterplan von Marigona Sun bei Tag'],
    a7: ['An open kitchen lit in the evening', 'Eine offene Küche am Abend'],
    a8: ['A living room opening onto the pool at sunset', 'Ein Wohnraum, offen zum Pool bei Sonnenuntergang'],
    a9: ['A staircase and piano in soft light', 'Treppe und Flügel in weichem Licht'],
    a10: ['A lit terrace in the evening', 'Eine beleuchtete Terrasse am Abend'],
    a11: ['An aerial view of the neighbourhood and the lake', 'Luftbild des Viertels und des Sees'],
    a12: ['A dandelion in the sunset light', 'Ein Löwenzahn im Abendlicht'],
    a14: ['A pool facing the open sky', 'Ein Pool unter offenem Himmel'],
    go: ['Discover', 'Entdecken'], dest: ['Main destinations', 'Wichtige Ziele'], map_l: ['Map', 'Karte'],
    j1: ['Light', 'Licht'], j2: ['Living', 'Wohnen'], j3: ['Terrace', 'Terrasse'], j4: ['Pool', 'Pool']
  };
  var X = {
    title: ['Marigona Sun · 801 m mbi Prishtinë', 'Marigona Sun · 801 m above Prishtina', 'Marigona Sun · 801 m über Prishtina'],
    err: ['Ju lutem shkruani emrin dhe telefonin ose emailin.', 'Please add your name and a phone number or email.', 'Bitte geben Sie Ihren Namen und Telefon oder E-Mail an.'],
    hi: ['Përshëndetje, jam %n. Do të doja një vizitë private në Marigona Sun.', 'Hello, I am %n. I would like a private viewing at Marigona Sun.', 'Hallo, ich bin %n. Ich möchte einen privaten Besuch bei Marigona Sun.'],
    house: ['Shtëpia', 'House', 'Haus'], tel: ['Telefoni', 'Phone', 'Telefon'],
    wamsg: ['Përshëndetje, jam i interesuar për Marigona Sun dhe do të doja më shumë informata rreth projektit.', 'Hello, I am interested in Marigona Sun and would like more information about the project.', 'Hallo, ich interessiere mich für Marigona Sun und hätte gerne mehr Informationen zum Projekt.'],
    subj: ['Vizitë private · Marigona Sun', 'Private viewing · Marigona Sun', 'Privater Besuch · Marigona Sun']
  };

  /* page-specific texts (set by a page script that loads first) */
  if (w.MS_EXTRA) Object.keys(w.MS_EXTRA).forEach(function (k) { T[k] = w.MS_EXTRA[k].slice(); });

  /* keep the Albanian originals */
  $$('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (T[k] && T[k].length === 2) T[k].unshift(el.innerHTML); });
  $$('[data-ta]').forEach(function (el) {
    el.getAttribute('data-ta').split(';').forEach(function (p) {
      var a = p.split(':'), k = a[1]; if (T[k] && T[k].length === 2) T[k].unshift(el.getAttribute(a[0]) || '');
    });
  });
  var L = 0;
  function setLang(i) {
    L = i;
    root.lang = ['sq', 'en', 'de'][i];
    $$('[data-t]').forEach(function (el) { var v = T[el.getAttribute('data-t')]; if (v) el.innerHTML = v[i]; });
    $$('[data-ta]').forEach(function (el) {
      el.getAttribute('data-ta').split(';').forEach(function (p) { var a = p.split(':'), v = T[a[1]]; if (v) el.setAttribute(a[0], v[i]); });
    });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-lang') === i)); });
    var pt = (root.getAttribute('data-title') || '').split('|');
    d.title = pt.length === 3 ? (/Marigona/.test(pt[i]) ? pt[i] : pt[i] + ' · Marigona Sun') : X.title[i];
    var wa = $('#wa'); if (wa) wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(X.wamsg[i]);
    try { localStorage.setItem('ms-lang', root.lang); } catch (e) {}
    d.dispatchEvent(new CustomEvent('ms-lang', { detail: i }));
  }
  w.MS = { T: T, lang: function () { return L; } };
  $$('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(+b.getAttribute('data-lang')); }); });
  var saved = null; try { saved = localStorage.getItem('ms-lang'); } catch (e) {}
  setLang(Math.max(0, ['sq', 'en', 'de'].indexOf(saved)));
  root.removeAttribute('data-pending-lang');

  /* ---------- header + menu ---------- */
  var hd = $('#hd'), burger = $('.burger'), menu = $('#menu'), lastY = 0;
  function onHead() {
    var y = w.scrollY;
    hd.classList.toggle('solid', y > 40);
    hd.classList.toggle('away', y > 600 && y > lastY && !menu.classList.contains('open'));
    lastY = y;
  }
  function toggleMenu(open) {
    menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); hd.classList.toggle('menu-open', open); if (open) hd.classList.remove('away');
    d.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { toggleMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); burger.focus(); } });

  /* ---------- hero slideshow ---------- */
  var figs = $$('.hs figure'), dots = $$('.hero-n button'), cur = 0, timer;
  if (!figs.length) { figs = [d.createElement('i')]; dots = [d.createElement('i')]; }
  function show(i) {
    figs[cur].classList.remove('on'); dots[cur].classList.remove('on');
    cur = (i + figs.length) % figs.length;
    var img = $('img', figs[cur]);
    if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); }
    void dots[cur].offsetWidth;
    figs[cur].classList.add('on'); dots[cur].classList.add('on');
  }
  function play() { clearInterval(timer); if (!reduce && figs.length > 1) timer = setInterval(function () { show(cur + 1); }, 7000); }
  dots.forEach(function (b, i) { b.addEventListener('click', function () { show(i); play(); }); });
  w.addEventListener('load', function () {
    $$('.hs img[data-srcset]').forEach(function (img) { var p = new Image(); p.sizes = img.sizes; p.srcset = img.dataset.srcset; });
    play();
  });
  if (reduce) dots[0].classList.remove('on');
  requestAnimationFrame(function () { requestAnimationFrame(function () { d.body.classList.add('ready'); }); });

  /* ---------- reveal + count ---------- */
  function count(el) {
    var n = +el.getAttribute('data-count'), tn = el.firstChild, t0 = null;
    if (reduce || !tn || tn.nodeType !== 3) return;
    (function step(ts) {
      if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1800), e = 1 - Math.pow(1 - p, 3);
      tn.nodeValue = String(Math.round(n * e)); if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  if ('IntersectionObserver' in w) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        $$('[data-count]', e.target).forEach(count);
        if (e.target.id === 'cmp') hint();
        io.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    $$('.rv, .mani, .ph').forEach(function (el) { io.observe(el); });
  } else { $$('.rv, .mani, .ph').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- day / night compare ---------- */
  /* the split follows the pointer: hover with a mouse, touch or drag with a finger, arrows on the keyboard */
  var cmp = $('#cmp'), cmpV = 50, touched = false;
  function setP(v) {
    if (!cmp) return; cmpV = Math.max(0, Math.min(100, v));
    cmp.style.setProperty('--p', cmpV.toFixed(2) + '%'); cmp.setAttribute('aria-valuenow', String(Math.round(cmpV)));
  }
  function fromEvent(e) { var r = cmp.getBoundingClientRect(); setP((e.clientX - r.left) / r.width * 100); }
  if (cmp) {
    cmp.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || e.pressure > 0 || e.buttons) { touched = true; fromEvent(e); } });
    cmp.addEventListener('pointerdown', function (e) { touched = true; fromEvent(e); });
    cmp.addEventListener('keydown', function (e) {
      var k = e.key, s = e.shiftKey ? 10 : 4;
      if (k === 'ArrowLeft' || k === 'ArrowDown') setP(cmpV - s);
      else if (k === 'ArrowRight' || k === 'ArrowUp') setP(cmpV + s);
      else if (k === 'Home') setP(0); else if (k === 'End') setP(100); else return;
      touched = true; e.preventDefault();
    });
  }
  function hint() {
    if (reduce || !cmp) return; var t0 = null;
    (function step(ts) {
      if (touched) return;
      if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 2200), v = 50 + 30 * Math.sin(p * Math.PI * 2) * (1 - p);
      setP(v); if (p < 1) requestAnimationFrame(step); else setP(50);
    })(performance.now());
  }

  /* ---------- location map: list and map highlight each other ---------- */
  var svg = $('.mhm');
  if (svg) {
    var groups = $$('.mhm-dest > g', svg), items = $$('.dl button'), pinned = -1;
    var focusD = function (i) {
      svg.classList.toggle('focus', i >= 0);
      groups.forEach(function (g, k) { g.classList.toggle('act', k === i); });
      items.forEach(function (b) { b.classList.toggle('act', +b.getAttribute('data-d') === i); });
    };
    items.forEach(function (b) {
      var i = +b.getAttribute('data-d');
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('mouseenter', function () { focusD(i); });
      b.addEventListener('mouseleave', function () { focusD(pinned); });
      b.addEventListener('click', function () {
        pinned = pinned === i ? -1 : i; focusD(pinned);
        items.forEach(function (o) { o.setAttribute('aria-pressed', String(+o.getAttribute('data-d') === pinned)); });
      });
    });
    groups.forEach(function (g, i) { g.addEventListener('mouseenter', function () { focusD(i); }); g.addEventListener('mouseleave', function () { focusD(pinned); }); });
    /* destination names on the map follow the language */
    var relabel = function () {
      groups.forEach(function (g, i) {
        var b = items.filter(function (o) { return +o.getAttribute('data-d') === i; })[0]; if (!b) return;
        var nm = $('span', b).textContent, sp = $$('.mhm-dest-name tspan', g), words = nm.split(' ');
        var lines = sp.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [nm];
        sp.slice(0, -1).forEach(function (t, k) { t.textContent = lines[k] || ''; });
      });
    };
    d.addEventListener('ms-lang', relabel); relabel();
  }

  /* ---------- pinned horizontal houses + parallax ---------- */
  var hx = $('#shtepite'), track = $('#hxt'), bar = $('#hxp'), pinOn = false, travel = 0;
  var pars = $$('[data-par]');
  function layout() {
    pinOn = !!track && !reduce && w.innerWidth > 900;
    if (pinOn) { travel = Math.max(0, track.scrollWidth - w.innerWidth); hx.style.height = (w.innerHeight + travel) + 'px'; }
    else if (track) { hx.style.height = ''; track.style.transform = ''; }
    frame();
  }
  function frame() {
    var y = w.scrollY, vh = w.innerHeight;
    if (pinOn) {
      var p = Math.max(0, Math.min(1, (y - hx.offsetTop) / Math.max(1, hx.offsetHeight - vh)));
      track.style.transform = 'translate3d(' + (-p * travel).toFixed(1) + 'px,0,0)';
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    }
    if (!reduce && w.innerWidth > 700) {
      pars.forEach(function (el) {
        if (el.classList.contains('hs')) { if (y < vh) el.style.transform = 'translate3d(0,' + (y * 0.25).toFixed(1) + 'px,0)'; return; }
        var r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
        var k = parseFloat(el.getAttribute('data-par')) || 0;
        el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * k).toFixed(1) + 'px,0)';
      });
    }
  }
  var ticking = false;
  w.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onHead(); frame(); });
  }, { passive: true });
  w.addEventListener('resize', layout);
  w.addEventListener('load', layout);
  layout(); onHead();

  /* ---------- cursor ---------- */
  if (fine && !reduce) {
    var c = $('#cur'), cx = 0, cy = 0, tx = 0, ty = 0;
    d.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; c.classList.add('on'); });
    d.addEventListener('mouseleave', function () { c.classList.remove('on'); });
    d.addEventListener('mouseover', function (e) { c.classList.toggle('big', !!e.target.closest('a,button,.cmp,label')); });
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; requestAnimationFrame(loop); })();
  }

  /* ---------- private viewing dialog ---------- */
  var dlg = $('#vz'), form = $('#vzf'), err = $('#vze'), house = '', opener = null;
  $$('[data-open]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!dlg.showModal) return;
      e.preventDefault(); opener = a; house = a.getAttribute('data-house') || '';
      form.x.value = house ? X.house[L] + ': ' + house : '';
      err.textContent = ''; dlg.showModal(); setTimeout(function () { form.n.focus(); }, 30);
    });
  });
  $('.x', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { if (opener) opener.focus(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var how = e.submitter ? e.submitter.value : 'wa';
    var n = form.n.value.trim(), p = form.p.value.trim(), m = form.e.value.trim(), x = form.x.value.trim();
    if (!n || (!p && !m)) { err.textContent = X.err[L]; (n ? form.p : form.n).focus(); return; }
    var msg = X.hi[L].replace('%n', n) + (p ? '\n' + X.tel[L] + ': ' + p : '') + (m ? '\nEmail: ' + m : '') + (x ? '\n' + x : '');
    if (how === 'mail') w.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(X.subj[L]) + '&body=' + encodeURIComponent(msg);
    else w.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    dlg.close();
  });

  /* ---------- cookie notice (shown on every visit, choice saved) ---------- */
  /* appears once the visitor starts scrolling, so the opening view stays clean */
  var ck = $('#ck'), ckShown = false;
  function showCk() { if (ckShown) return; ckShown = true; ck.hidden = false; w.removeEventListener('scroll', ckScroll); }
  function ckScroll() { if (w.scrollY > 120) showCk(); }
  w.addEventListener('scroll', ckScroll, { passive: true });
  setTimeout(showCk, 9000);
  $$('[data-ck]', ck).forEach(function (b) {
    b.addEventListener('click', function () { try { localStorage.setItem('ms-cookies', b.getAttribute('data-ck')); } catch (e) {} ck.hidden = true; });
  });
})();

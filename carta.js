/* ROCE · Carta digital: hojas (Brunch / Bebidas / Bakery) que se cambian como las de una carpeta, lista tipográfica,
   filtro de alérgenos y ES/EN. Sin cookies ni rastreo. */
(function () {
  'use strict';
  var D = window.CARTA;
  /* Los platos de Cocina sin foto propia llevan una foto genérica (plato cubierto con cloche). */
  D.sections.forEach(function (s) {
    if (s.id !== 'kitchen') return;
    (s.groups || []).forEach(function (g) { g.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { if (!it.img) it.img = '/assets/dishes/plato-cubierto.webp'; }); }); });
  });
  var UI = {
    es: { nutri: 'Valores nutricionales por ración: calorías, proteínas, hidratos y grasas', allergies: 'Alergias', al_leg: 'Alérgenos', filters: 'Filtros', f_h: 'Filtra la carta', f_p: 'Marca alérgenos, tipo de dieta o ingredientes y te mostramos solo lo que encaja.', diet_h: 'Tipo de dieta', al_t: 'Alérgenos (ocultamos los platos que los llevan)', ing_h: 'Ingredientes', clear: 'Quitar todo', clear_sec: 'Borrar', done: 'Ver carta', without: 'Sin', with_: 'Con', pending: 'Consúltalo con el equipo', soon: 'Muy pronto', soon_p: 'Estamos preparando esta carta.',
      b_al: 'Sin alérgenos', b_diet: 'Dieta', diet_note: 'La dieta y los ingredientes son orientativos según lo que figura en la carta. Si tienes dudas, pregunta al equipo.',
      note: 'Si tienes alguna alergia o intolerancia, avisa a nuestro equipo antes de pedir. Pueden existir trazas de otros alérgenos. Los alérgenos de las bebidas los confirma el equipo. «High protein»: al menos el 20 % de la energía del plato procede de proteínas. La hoja indica plato vegano según los ingredientes indicados, sin contar posibles trazas.', remove: 'Quitar filtros', next: 'Sigue bajando para ver', menu: 'Carta', menu_btn: 'Menú', close: 'Cerrar', cats: 'Categorías' },
    en: { nutri: 'Nutrition per serving: calories, protein, carbs and fat', allergies: 'Allergies', al_leg: 'Allergens', filters: 'Filters', f_h: 'Filter the menu', f_p: 'Tick allergens, diet or ingredients and we will show only what fits.', diet_h: 'Diet', al_t: 'Allergens (we hide dishes containing them)', ing_h: 'Ingredients', clear: 'Clear all', clear_sec: 'Clear', done: 'See menu', without: 'Without', with_: 'With', pending: 'Ask our team', soon: 'Coming soon', soon_p: 'We are preparing this menu.',
      b_al: 'Without allergens', b_diet: 'Diet', diet_note: 'Diet and ingredients are indicative, based on what the menu lists. If in doubt, ask our team.',
      note: 'If you have any allergy or intolerance, please tell our team before ordering. Traces of other allergens may be present. Allergens in drinks are confirmed by our team. "High protein": at least 20% of the dish\'s energy comes from protein. The leaf marks a vegan dish based on the listed ingredients, traces not included.', remove: 'Clear filters', next: 'Keep scrolling to see', menu: 'Menu', menu_btn: 'Menu', close: 'Close', cats: 'Categories' }
  };
  var DIETS = [
    { k: 'veg', es: 'Vegetariano', en: 'Vegetarian' }, { k: 'vegan', es: 'Vegano', en: 'Vegan' }, { k: 'pesc', es: 'Pescetariano', en: 'Pescatarian' },
    { k: 'gf', es: 'Sin gluten', en: 'Gluten-free' }, { k: 'lf', es: 'Sin lácteos', en: 'Dairy-free' }
  ];
  var ING = [
    { k: 'pollo', es: 'Pollo', en: 'Chicken', re: /\bpollo\b/ }, { k: 'ternera', es: 'Ternera / vacuno', en: 'Beef', re: /ternera|\bvaca\b|entrecot|pastrami|costilla/ },
    { k: 'pato', es: 'Pato', en: 'Duck', re: /\bpato\b|magret/ }, { k: 'bacon', es: 'Bacon', en: 'Bacon', re: /bacon/ }, { k: 'jamon', es: 'Jamón', en: 'Ham', re: /jamon/ },
    { k: 'cecina', es: 'Cecina', en: 'Cured beef', re: /cecina/ }, { k: 'salmon', es: 'Salmón', en: 'Salmon', re: /salmon/ }, { k: 'atun', es: 'Atún', en: 'Tuna', re: /\batun\b|ventresca/ },
    { k: 'huevo', es: 'Huevo', en: 'Egg', re: /huevo/ }, { k: 'queso', es: 'Queso', en: 'Cheese', re: /queso|burrata|cottage|cheddar|\bedam\b|\bfeta\b|parmesano/ },
    { k: 'yogur', es: 'Yogur / kéfir', en: 'Yogurt / kefir', re: /yogur|kefir/ }, { k: 'aguacate', es: 'Aguacate', en: 'Avocado', re: /aguacate|guacamole/ },
    { k: 'tomate', es: 'Tomate', en: 'Tomato', re: /tomate/ }, { k: 'cebolla', es: 'Cebolla', en: 'Onion', re: /cebolla/ }, { k: 'pepino', es: 'Pepino', en: 'Cucumber', re: /pepino/ },
    { k: 'hummus', es: 'Hummus', en: 'Hummus', re: /hummus/ }, { k: 'berenjena', es: 'Berenjena', en: 'Aubergine', re: /berenjena/ }, { k: 'calabacin', es: 'Calabacín', en: 'Courgette', re: /calabacin/ },
    { k: 'rucula', es: 'Rúcula', en: 'Rocket', re: /rucula/ }, { k: 'espinaca', es: 'Espinaca', en: 'Spinach', re: /espinaca/ }, { k: 'apio', es: 'Apio', en: 'Celery', re: /\bapio\b/ },
    { k: 'ajo', es: 'Ajo', en: 'Garlic', re: /\bajo\b/ }, { k: 'sesamo', es: 'Sésamo', en: 'Sesame', re: /sesamo/ }, { k: 'quinoa', es: 'Quinoa', en: 'Quinoa', re: /quinoa/ },
    { k: 'arroz', es: 'Arroz', en: 'Rice', re: /arroz/ }, { k: 'falafel', es: 'Falafel', en: 'Falafel', re: /falafel/ }, { k: 'remolacha', es: 'Remolacha', en: 'Beetroot', re: /remolacha/ },
    { k: 'mango', es: 'Mango', en: 'Mango', re: /\bmango\b/ }, { k: 'platano', es: 'Plátano', en: 'Banana', re: /platano/ }, { k: 'pina', es: 'Piña', en: 'Pineapple', re: /\bpina\b/ },
    { k: 'manzana', es: 'Manzana', en: 'Apple', re: /manzana/ }, { k: 'coco', es: 'Coco', en: 'Coconut', re: /\bcoco\b/ }, { k: 'cacahuete', es: 'Cacahuete', en: 'Peanut', re: /cacahuete/ },
    { k: 'granola', es: 'Granola', en: 'Granola', re: /granola/ }, { k: 'miel', es: 'Miel', en: 'Honey', re: /\bmiel\b/ }, { k: 'jengibre', es: 'Jengibre', en: 'Ginger', re: /jengibre/ }
  ];
  var RE = {
    meat: /pollo|\bpato\b|magret|costilla|bacon|jamon|cecina|ternera|\bvaca\b|entrecot|pastrami|filete|chorizo/, fish: /salmon|\batun\b|ventresca|pescado|anchoa/,
    dairy: /queso|burrata|cottage|cheddar|\bedam\b|\bfeta\b|parmesano|yogur|kefir|mantequilla|leche|\bnata\b/, egg: /huevo|holandesa|mayonesa|\bmayo\b/, honey: /\bmiel\b/
  };
  var L = 'es';
  try { L = localStorage.getItem('roce_lang') || (/^en/i.test(navigator.language || '') ? 'en' : 'es'); } catch (e) {}
  /* Filtros activos: alérgenos a evitar, tipo de dieta e ingredientes (sin / con) */
  var F = { al: [], diet: [], ing: { m: 'sin', k: [] } };
  try { var s0 = JSON.parse(sessionStorage.getItem('roce_carta_f') || 'null'); if (s0) F = { al: s0.al || [], diet: s0.diet || [], ing: s0.ing || { m: 'sin', k: [] } }; } catch (e) {}
  var cur = (location.hash || '').replace('#', '');
  cur = { brunch: 'kitchen', bebidas: 'coffee' }[cur] || cur;   // enlaces antiguos
  var landing = !D.sections.some(function (s) { return s.id === cur; });   // el QR abre primero el menú; desde ahí se elige la carta
  if (landing) cur = 'kitchen';

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tx = function (o) { return o == null ? '' : typeof o === 'string' ? o : (o[L] || o.es || ''); };
  var ui = function (k) { return UI[L][k]; };
  function money(p) {
    if (p == null || p === '') return '';
    if (Array.isArray(p)) return p.map(money).join(' / ');
    if (typeof p === 'string') return p;
    return p.toFixed(2).replace('.', ',') + ' €';
  }
  function als(arr) { return arr && arr.length ? '<span class="cv-als" aria-label="' + esc(ui('allergies')) + '">' + arr.map(function (n) { return '<span class="cv-al" title="' + esc(tx(D.allergens[n - 1])) + '">' + n + '</span>'; }).join('') + '</span>' : ''; }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  /* Ingredientes (por texto) y dietas (por texto + alérgenos). y = cumple, n = no, u = sin datos (bebidas sin alérgenos confirmados). `diet: [...]` en menu.js lo fuerza a mano. */
  function analyze(it, blk) {
    if (it._a) return it._a;
    var txt = norm([it.name, it.es, (it.variants || []).map(function (v) { return v.name + ' ' + v.es; }).join(' ')].join(' '));
    var al = it.al || [], known = !blk.alPending || !!it.es, yn = function (b) { return b ? 'y' : 'n'; };
    var meat = RE.meat.test(txt), fish = RE.fish.test(txt), dairy = RE.dairy.test(txt);
    var dt = {
      veg: known ? yn(!meat && !fish) : 'u', pesc: known ? yn(!meat) : 'u',
      vegan: known ? yn(!meat && !fish && !dairy && !RE.egg.test(txt) && !RE.honey.test(txt) && al.indexOf(3) === -1 && al.indexOf(7) === -1) : 'u',
      gf: blk.alPending ? 'u' : yn(al.indexOf(1) === -1), lf: blk.alPending ? 'u' : yn(al.indexOf(7) === -1 && !dairy)
    };
    if (Array.isArray(it.diet)) DIETS.forEach(function (d) { dt[d.k] = it.diet.indexOf(d.k) !== -1 ? 'y' : 'n'; });
    it._a = { dt: dt, ing: ING.filter(function (g) { return g.re.test(txt); }).map(function (g) { return g.k; }), text: !!it.es };
    return it._a;
  }
  function attrs(it, blk) {
    var a = analyze(it, blk), dt = DIETS.map(function (d) { return d.k + ':' + a.dt[d.k]; }).join(',');
    return ' data-al="' + (it.al || []).join(',') + '" data-dt="' + dt + '" data-ing="' + a.ing.join(',') + '"' + (blk.alPending ? ' data-pending="1"' : '') + (a.text ? ' data-text="1"' : '');
  }
  var secById = function (id) { return D.sections.filter(function (s) { return s.id === id; })[0]; };

  /* Valores nutricionales por ración: [kcal, proteínas, hidratos, grasas]. */
  function nut(n, est) {
    var l = L === 'en' ? ['kcal', 'protein', 'carbs', 'fat'] : ['kcal', 'de proteína', 'de hidratos', 'de grasa'], u = ['', ' g', ' g', ' g'], k = ['n-k', 'n-p', 'n-c', 'n-g'];
    return '<p class="cv-nut' + (est ? ' is-est' : '') + '" aria-label="' + esc(ui('nutri')) + '">' + n.slice(0, 4).map(function (v, i) { return '<span class="' + k[i] + '"><i>' + (est && !i ? '≈' : '') + v + u[i] + '</i> <b>' + l[i] + '</b></span>'; }).join('') + '</p>';
  }
  /* ── Platos y listas ── */
  /* «High protein»: solo en platos con valores propios (no estimados) y si al menos el 20 % de la energía procede de proteínas
     (declaración nutricional «alto contenido en proteínas», Reglamento (CE) 1924/2006). Se calcula con los valores de cada plato. */
  var HP_MIN = 0.25;   // mínimo legal 20 %; en ROCE se exige el 25 % para tener margen con el redondeo de los valores
  var HP_BLOCKS = ['Tostadas', 'Açaí & Yogur', 'Sándwiches', 'Starters', 'Pokes', 'Platos ROCE'];
  function highProtein(it, blk) { return !!(it.nut && !it.nutEst && it.nut[0] > 0 && HP_BLOCKS.indexOf(blk.key || (blk.title && blk.title.es)) !== -1 && it.nut[1] * 4 / it.nut[0] >= HP_MIN); }
  /* Vegano (hoja): solo platos con descripción, que salen veganos del análisis de ingredientes y alérgenos, o confirmados a mano con
     `diet: ['vegan']` en menu.js. Sin descripción no hay forma de saberlo; con granola (puede llevar miel) se exige confirmación a mano. */
  function isVegan(it, blk) {
    if (Array.isArray(it.diet)) return it.diet.indexOf('vegan') !== -1;   // confirmado a mano (cocina): vale en cualquier bloque
    if (HP_BLOCKS.indexOf(blk.key || (blk.title && blk.title.es)) === -1) return false;
    return !!it.es && analyze(it, blk).dt.vegan === 'y' && !/granola/.test(norm([it.name, it.es].join(' ')));
  }
  var LEAF = '<svg class="cv-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5C4.5 10 10 4 20 4c0 10-6 15.500-15.500 15.500Z"/><path d="M4.5 19.500 13 11"/></svg>';
  function tags(it, blk) {
    var t = '';
    if (highProtein(it, blk)) t += '<span class="cv-hp" title="' + esc(L === 'en' ? 'At least 20% of the energy comes from protein' : 'Al menos el 20 % de la energía procede de proteínas') + '">High protein</span>';
    return t ? '<p class="cv-hp-row">' + t + '</p>' : '';
  }
  function item(it, blk, n) {
    var dup = it.code && it.code === it.name;
    var h = '<li class="cv-item' + (it.img ? ' has-thumb' : '') + (dup ? ' is-coded' : '') + '" id="it-' + blk._id + '-' + n + '"' + attrs(it, blk) + '><div class="cv-i-main"><div class="cv-i-top"><span class="cv-i-name">' +
      (it.code && !dup && !blk.hideCode ? '<em>' + esc(it.code) + '</em>' : '') + esc(it.name) + (isVegan(it, blk) ? '<span class="cv-vgl" role="img" aria-label="' + esc(L === 'en' ? 'Vegan' : 'Vegano') + '" title="' + esc(L === 'en' ? 'Vegan, based on the listed ingredients' : 'Vegano, según los ingredientes indicados') + '">' + LEAF + '</span>' : '') + (it.note ? ' <small>' + esc(tx(it.note)) + '</small>' : '') + als(it.al) +
      (blk.alPending ? '<span class="cv-pend">' + esc(ui('pending')) + '</span>' : '') + '</span><span class="cv-price">' + money(it.price) + '</span></div>' +
      tags(it, blk);
    if (it.es) h += '<p class="cv-i-desc">' + esc(tx({ es: it.es, en: it.en })) + '</p>';
    if (it.tag) h += '<p class="cv-i-desc cv-i-tag">' + esc(tx(it.tag)) + '</p>';
    if (it.desc) h += '<p class="cv-i-desc cv-i-wd">' + esc(tx(it.desc)) + '</p>';
    if (it.kw) h += '<p class="cv-i-kw">' + esc(tx(it.kw)) + '</p>';
    if (it.nut) h += nut(it.nut, it.nutEst);
    if (it.variants && !it.req) h += '<ul class="cv-variants">' + it.variants.map(function (v) { return '<li><b>' + esc(v.name) + '</b><span>' + esc(tx({ es: v.es, en: v.en })) + '</span>' + als(v.al) + '</li>'; }).join('') + '</ul>';
    h += '</div>' + (it.img ? '<img class="cv-thumb" src="' + esc(it.img) + '" alt="" loading="lazy" decoding="async" width="90" height="90">' : '') + '</li>';
    return h;
  }
  function extras(b) {
    if (!b.extras) return '';
    return '<div class="cv-extras"><h4>' + esc(tx(b.extras.title)) + '</h4><ul>' + b.extras.list.map(function (e) {
      return '<li><span>' + esc(tx(e[0])) + '</span><span class="cv-price">' + esc(money(e[1])) + '</span></li>';
    }).join('') + '</ul></div>';
  }
  var DUMB = '<svg class="cv-dumb" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12h9"/><rect x="4.5" y="7.5" width="3" height="9" rx="1"/><rect x="16.5" y="7.5" width="3" height="9" rx="1"/><path d="M2.5 10v4M21.5 10v4"/></svg>';
  function cat(id, b) {
    b._id = id;
    return '<section class="cv-cat" id="' + id + '"><button type="button" class="cv-cat-h" aria-expanded="true" data-toggle="' + id + '"><span class="cv-cat-t"><h3>' + (b.key === 'Extras' ? DUMB : '') + esc(tx(b.title)) + '</h3>' +
      (b.note ? '<small>' + esc(tx(b.note)) + '</small>' : '') + '</span><svg class="cv-chev" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>' +
      '<div class="cv-cat-body"><ul class="cv-items">' + b.items.map(function (i, n) { return item(i, b, n); }).join('') + '</ul>' + extras(b) + '</div></section>';
  }
  // el título vertical se adapta a su longitud (así cabe entero aunque sea largo: COFFEE & MATCHA)
  function page(s, si) {
    var h = '<article class="cv-paper is-' + s.color + (s.soon ? ' is-soon' : '') + '" id="pg-' + s.id + '" data-sec="' + s.id + '"' + (s.id === cur ? '' : ' hidden') + '><div class="cv-paper-in"><h1 class="cv-sr">' + esc(tx(s.title)) + '</h1>';
    var body = '';
    if (s.soon) body += '<div class="cv-soon"><b>' + esc(ui('soon')) + '</b><p>' + esc(s.desc ? tx(s.desc) : ui('soon_p')) + '</p></div>';
    else s.groups.forEach(function (g, gi) {
      var same = tx(g.title) === tx(s.title);   /* el nombre de la hoja ya se ve en el margen: no se repite como encabezado */
      body += '<div class="cv-group">';
      if (!same || g.note) body += '<div class="cv-gh">' + (same ? '' : '<h2>' + esc(tx(g.title)) + '</h2>') + (g.note ? '<span>' + esc(tx(g.note)) + '</span>' : '') + '</div>';
      g.blocks.forEach(function (b, bi) { var id = 'c' + si + gi + bi; body += cat(id, b); });
      body += '</div>';
    });
    return h + body + '</div><div class="cv-spine" aria-hidden="true"><div class="cv-run">' + new Array(61).join('<i>' + esc(tx(s.title)) + '</i>') + '</div></div></article>';
  }

  var LEGAL = [['aviso-legal', 'Aviso legal', 'Legal notice'], ['terminos', 'Términos y condiciones', 'Terms & conditions'], ['cookies', 'Cookies', 'Cookies'], ['privacidad', 'Política de privacidad', 'Privacy policy']];
  function legalHtml() { return LEGAL.map(function (x) { return '<a href="https://roce.es/' + x[0] + '.html" target="_blank" rel="noopener">' + (L === 'en' ? x[2] : x[1]) + '</a>'; }).join(' · '); }
  function render() {
    document.documentElement.lang = L;
    $('cvLegalF').innerHTML = legalHtml();
    $('cvAlLabel').textContent = ui('filters'); $('cvMenuLabel').textContent = ui('menu_btn'); $('cvCloseLabel').textContent = ui('close');
    $('cvDisclaimer').textContent = ui('note');
    $('cvSheetTitle').textContent = ui('f_h'); $('cvSheetText').textContent = ui('f_p'); $('cvAlClear').textContent = ui('clear'); $('cvAlDone').textContent = ui('done');
    $('cvDietH').textContent = ui('diet_h'); $('cvAlH').textContent = ui('al_t'); $('cvIngH').textContent = ui('ing_h');
    ['cvDietClear', 'cvAlClearSec', 'cvIngClear'].forEach(function (id) { $(id).textContent = ui('clear_sec'); }); $('cvDietNote').textContent = ui('diet_note');
    $('cvSections').innerHTML = D.sections.map(page).join('');
    buildSheet(); applyFilter(); endFlip(); sheetState(); measure(); onScroll(); paintNext();
  }

  /* ── Cambiar de hoja: la hoja se abre / se cierra como en una carpeta ── */
  var flipping = null, TOUCH = window.matchMedia('(pointer: coarse)');
  function endFlip() {
    if (!flipping) return;
    clearTimeout(flipping.t);
    [].forEach.call(document.querySelectorAll('.cv-paper'), function (p) { p.classList.remove('flip-away', 'flip-in'); p.hidden = p.dataset.sec !== cur; });
    flipping = null;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function sheetState(keep) {
    var s = secById(cur);
    document.documentElement.setAttribute('data-sheet', s.color);
    [].forEach.call(document.querySelectorAll('.cv-paper'), function (p) { p.hidden = p.dataset.sec !== cur && p.dataset.sec !== keep; });
  }
  function setSheet(id) {
    endFlip();
    if (id === cur) return;
    var idx = function (x) { return D.sections.map(function (s) { return s.id; }).indexOf(x); };
    var from = $('pg-' + cur), to = $('pg-' + id), forward = idx(id) > idx(cur), old = cur;
    window.scrollTo({ top: 0, behavior: 'instant' });
    cur = id; sheetState(TOUCH.matches ? '' : old); measure();   /* en el móvil nunca se dejan dos hojas a la vez (el Safari/Chrome del iPhone aplazan las animaciones y quedaban superpuestas) */
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
    current = ''; onScroll(); paintNext();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { endFlip(); return; }
    if (TOUCH.matches) { to.classList.remove('fade-in'); void to.offsetWidth; to.classList.add('fade-in'); setTimeout(function () { to.classList.remove('fade-in'); }, 400); return; }
    var anim = forward ? from : to, dur = TOUCH.matches ? 460 : 740;
    anim.classList.add(forward ? 'flip-away' : 'flip-in');
    flipping = { t: setTimeout(endFlip, dur), at: Date.now(), dur: dur };
    anim.addEventListener('animationend', endFlip, { once: true });
  }
  /* Si la animación no ha terminado a tiempo (el Safari del iPhone aplaza los temporizadores mientras se toca o se desplaza la página),
     cualquier toque, scroll o vuelta a la pestaña la cierra: nunca pueden quedar dos cartas superpuestas. */
  ['touchstart', 'touchend', 'scroll', 'visibilitychange', 'pageshow'].forEach(function (ev) {
    (ev === 'visibilitychange' ? document : window).addEventListener(ev, function () { if (flipping && Date.now() - flipping.at >= flipping.dur) endFlip(); }, { passive: true });
  });

  /* ── Pie: leyenda para elegir a qué carta ir (nada automático al llegar abajo ni arriba) ── */
  function renderFootNav() {
    var n = $('cvFootNav'); if (!n) return;
    n.innerHTML = D.sections.map(function (s) {
      return '<button type="button" class="cv-fn' + (s.id === cur ? ' is-on' : '') + '" data-sec="' + s.id + '"><span>' + esc(tx(s.title)) + '</span>' + (s.soon ? '<small>' + esc(ui('soon')) + '</small>' : s.id === cur ? '<small>●</small>' : '<small>→</small>') + '</button>';
    }).join('');
  }
  function paintNext() { renderFootNav(); }


  /* ── Filtros: alérgenos + dieta + ingredientes ── */
  var presentIng = null;
  function ingPresent() {
    if (presentIng) return presentIng;
    var seen = {};
    D.sections.forEach(function (s) { s.groups.forEach(function (g) { g.blocks.forEach(function (b) { b.items.forEach(function (i) { analyze(i, b).ing.forEach(function (k) { seen[k] = 1; }); }); }); }); });
    presentIng = ING.filter(function (g) { return seen[g.k]; });
    return presentIng;
  }
  function buildSheet() {
    $('cvDietList').innerHTML = DIETS.map(function (d) {
      return '<button type="button" class="cv-pick" data-d="' + d.k + '" aria-pressed="' + (F.diet.indexOf(d.k) !== -1) + '"><i class="cv-radio"></i><span>' + esc(tx(d)) + '</span></button>';
    }).join('');
    $('cvAlList').innerHTML = D.allergens.map(function (a) {
      return '<button type="button" class="cv-pick" data-n="' + a.n + '" aria-pressed="' + (F.al.indexOf(a.n) !== -1) + '"><i class="cv-radio"></i><span>' + esc(tx(a)) + '</span><span class="cv-al">' + a.n + '</span></button>';
    }).join('');
    $('cvIngMode').innerHTML = ['sin', 'con'].map(function (m) { return '<button type="button" data-m="' + m + '" aria-pressed="' + (F.ing.m === m) + '">' + esc(m === 'sin' ? ui('without') : ui('with_')) + '</button>'; }).join('');
    $('cvIngList').innerHTML = ingPresent().map(function (g) {
      return '<button type="button" class="cv-chip" data-i="' + g.k + '" aria-pressed="' + (F.ing.k.indexOf(g.k) !== -1) + '">' + esc(tx(g)) + '</button>';
    }).join('');
  }
  function dtOf(el) { var o = {}; (el.dataset.dt || '').split(',').forEach(function (p) { var x = p.split(':'); o[x[0]] = x[1]; }); return o; }
  function applyFilter() {
    var n = F.al.length + F.diet.length + F.ing.k.length;
    document.body.classList.toggle('has-filter', n > 0);
    [].forEach.call(document.querySelectorAll('.cv-item'), function (el) {
      var al = (el.dataset.al || '').split(',').filter(Boolean).map(Number), hide = false, pend = false;
      if (F.al.length) { if (al.some(function (x) { return F.al.indexOf(x) !== -1; })) hide = true; else if (el.dataset.pending) pend = true; }
      var dt = dtOf(el);
      F.diet.forEach(function (k) { if (dt[k] === 'n') hide = true; else if (dt[k] !== 'y') pend = true; });
      if (F.ing.k.length) {
        var ing = (el.dataset.ing || '').split(',').filter(Boolean), hit = F.ing.k.some(function (k) { return ing.indexOf(k) !== -1; });
        if (F.ing.m === 'sin') { if (hit) hide = true; else if (el.dataset.pending && !el.dataset.text) pend = true; }
        else if (!hit) hide = true;
      }
      el.classList.toggle('is-hidden', hide);
      el.classList.toggle('is-pending', !hide && pend);
    });
    [].forEach.call(document.querySelectorAll('.cv-cat'), function (b) {
      b.classList.toggle('is-hidden', !!b.querySelector('.cv-item') && !b.querySelector('.cv-item:not(.is-hidden)'));
    });
    [].forEach.call(document.querySelectorAll('.cv-group'), function (g) { g.classList.toggle('is-hidden', !!g.querySelector('.cv-cat') && !g.querySelector('.cv-cat:not(.is-hidden)')); });
    var c = $('cvAlCount'); c.textContent = n; c.hidden = !n;
    $('cvDietClear').disabled = !F.diet.length; $('cvAlClearSec').disabled = !F.al.length; $('cvIngClear').disabled = !F.ing.k.length;
    var f = $('cvFilter'), parts = [];
    if (F.al.length) parts.push(ui('b_al') + ': <b>' + F.al.map(function (x) { return esc(tx(D.allergens[x - 1])); }).join(', ') + '</b>');
    if (F.diet.length) parts.push(ui('b_diet') + ': <b>' + F.diet.map(function (k) { return esc(tx(DIETS.filter(function (d) { return d.k === k; })[0])); }).join(', ') + '</b>');
    if (F.ing.k.length) parts.push((F.ing.m === 'sin' ? ui('without') : ui('with_')) + ': <b>' + F.ing.k.map(function (k) { return esc(tx(ING.filter(function (g) { return g.k === k; })[0])); }).join(', ') + '</b>');
    if (n) { f.hidden = false; f.innerHTML = '<span>' + parts.join(' · ') + '</span><button type="button" id="cvFilterOff">' + esc(ui('remove')) + '</button>'; $('cvFilterOff').onclick = function () { setF({ al: [], diet: [], ing: { m: F.ing.m, k: [] } }); }; }
    else f.hidden = true;
    try { sessionStorage.setItem('roce_carta_f', JSON.stringify(F)); } catch (e) {}
  }
  function setF(x) { F = x; buildSheet(); applyFilter(); }
  function toggle(arr, v) { var i = arr.indexOf(v); return i === -1 ? arr.concat(v) : arr.filter(function (y) { return y !== v; }); }

  /* ── Altura de la barra fija + pestaña activa según el scroll ── */
  function measure() { document.documentElement.style.setProperty('--bar', document.getElementById('top').offsetHeight + 'px'); }
  var ticking = false, current = '';
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var line = document.getElementById('top').offsetHeight + 40, id = '';
      [].forEach.call(document.querySelectorAll('#pg-' + cur + ' .cv-cat:not(.is-hidden)'), function (s) { if (s.getBoundingClientRect().top <= line) id = s.id; });
      if (!id) { var f = document.querySelector('#pg-' + cur + ' .cv-cat:not(.is-hidden)'); id = f ? f.id : ''; }
      current = id;
      $('cvCrumbT').textContent = document.documentElement.lang === 'en' ? 'Menu' : 'Menú';   /* el nombre de la carta ya va en la hoja */
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); });

  /* ── Eventos ── */
  function openCat(c) { if (c.classList.contains('is-closed')) { c.classList.remove('is-closed'); c.querySelector('.cv-cat-h').setAttribute('aria-expanded', 'true'); } }
  $('cvSections').addEventListener('click', function (e) {
    var b = e.target.closest('[data-toggle]'); if (!b) return;
    var c = $(b.dataset.toggle), open = c.classList.toggle('is-closed') === false;
    b.setAttribute('aria-expanded', String(open));
  });

  /* ── Menú de navegación a pantalla completa ── */
  function renderMenu() {
    var h = '<ul class="cv-m-list">' + D.sections.map(function (s) {
      var cs = s.soon ? [] : sheetCats(s.id), many = cs.length > 1;
      return '<li><button type="button" class="cv-m-sheet' + (s.id === cur ? ' is-on' : '') + (s.soon ? ' is-soon' : '') + (many ? ' has-subs' : '') + '"' + (many ? ' aria-expanded="false"' : '') + ' data-sec="' + s.id + '" style="--c:var(--' + s.color + ')"><span>' + esc(tx(s.title)) + '</span><span class="cv-m-side">' + (s.soon ? '<small>' + esc(ui('soon')) + '</small>' : many ? '<i aria-hidden="true"></i>' : '') + '</span></button>' +
        (many ? '<div class="cv-m-subs">' + cs.map(function (c) { return '<button type="button" class="cv-m-cat" data-sec="' + s.id + '" data-cat="' + c.id + '">' + esc(catName(c)) + '</button>'; }).join('') + '</div>' : '') + '</li>';
    }).join('') + '</ul>';
    $('cvMenuBody').innerHTML = h;
  }
  function menuPaint(on) { var h = document.documentElement, m = document.querySelector('meta[name="theme-color"]'); h.classList.toggle('menu-open', on); if (m) { if (on) { m.dataset.was = m.content; m.content = '#f6f3ec'; } else if (m.dataset.was) m.content = m.dataset.was; } }
  function openMenu() { renderMenu(); menuPaint(true); $('cvMenu').hidden = false; document.body.style.overflow = 'hidden'; $('cvMenuBtn').setAttribute('aria-expanded', 'true'); $('cvMenu').scrollTop = 0; $('cvMenu').focus({ preventScroll: true }); }
  function closeMenu() { landing = false; if ($('cvMenu').hidden) return; menuPaint(false); $('cvMenu').hidden = true; document.body.style.overflow = ''; $('cvMenuBtn').setAttribute('aria-expanded', 'false'); }
  function openAl() { var d = $('cvSheet'); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  $('cvFootNav').addEventListener('click', function (e) { var b = e.target.closest('.cv-fn'); if (b && b.dataset.sec !== cur) setSheet(b.dataset.sec); else if (b) window.scrollTo({ top: 0, behavior: 'smooth' }); });
  $('cvMenuBtn').addEventListener('click', openMenu);
  $('cvMenuClose').addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  $('cvMenuBody').addEventListener('click', function (e) {
    var s = e.target.closest('.cv-m-sheet'), c = e.target.closest('.cv-m-cat'), al = e.target.closest('#cvMenuAl');
    if (s) { if (unfold(s, $('cvMenuBody'), '.cv-m-sheet')) return; closeMenu(); setSheet(s.dataset.sec); }
    else if (c) { e.preventDefault(); closeMenu(); goCat(c.dataset.sec, c.dataset.cat); }
    else if (al) { closeMenu(); openAl(); }
  });
  $('cvAlBtn').addEventListener('click', openAl);
  /* Cartas y secciones, en el desplegable de «Menú» y en el menú de bienvenida: al tocar una carta se despliegan sus secciones
     (y se pliegan las de las demás); la que solo tiene una sección, o ninguna, se abre directamente. */
  function sheetCats(id) { var pg = $('pg-' + id); return pg ? [].slice.call(pg.querySelectorAll('.cv-cat:not(.is-hidden)')) : []; }
  function catName(c) { return c.querySelector('h3').textContent; }
  /* Pie del menú: idioma y enlaces legales, siempre abajo del todo. */
  function menuFoot() {
    return '<div class="cv-cm-foot"><div class="cv-cm-lang lang-switch" role="group" aria-label="Idioma / Language">' + ['es', 'en'].map(function (l) {
      return '<button type="button" data-lang="' + l + '" class="' + (L === l ? 'is-active' : '') + '" aria-current="' + (L === l) + '">' + l.toUpperCase() + '</button>';
    }).join('') + '</div><nav class="cv-cm-legal">' + legalHtml() + '</nav></div>';
  }
  function crumbMenu(on) {
    var m = $('cvCrumbMenu'), b = $('cvCrumb');
    if (on) {
      m.innerHTML = D.sections.map(function (s) {
        var here = s.id === cur, cs = s.soon ? [] : sheetCats(s.id), many = cs.length > 1, open = here && many;
        return '<div class="cv-cm-g' + (open ? ' is-open' : '') + '"><button type="button" role="menuitem" class="cv-cm-i' + (s.soon ? ' is-soon' : '') + (many ? ' has-subs' : '') + '"' + (here ? ' aria-current="true"' : '') + (many ? ' aria-expanded="' + open + '"' : '') + ' data-sec="' + s.id + '"><span>' + esc(tx(s.title)) + '</span>' + (s.soon ? '<small>' + esc(ui('soon')) + '</small>' : many ? '<i aria-hidden="true"></i>' : '') + '</button>' +
          (many ? '<div class="cv-cm-subs">' + cs.map(function (c) { return '<button type="button" role="menuitem" class="cv-cm-c' + (here && c.id === current ? ' is-on' : '') + '" data-sec="' + s.id + '" data-cat="' + c.id + '">' + esc(catName(c)) + '</button>'; }).join('') + '</div>' : '') + '</div>';
      }).join('') + menuFoot();
    }
    if (on) m.style.setProperty('--cm-top', Math.round($('top').getBoundingClientRect().bottom) + 'px');   // justo bajo la cabecera
    m.hidden = !on; b.setAttribute('aria-expanded', String(!!on));
    if (on) m.scrollTop = 0;
  }
  /* Abre la carta tocada y cierra las demás; devuelve false si no tiene nada que desplegar. */
  function unfold(item, box, rowSel) {
    if (!item.classList.contains('has-subs')) return false;
    var g = item.parentNode, open = !g.classList.contains('is-open');
    [].forEach.call(box.querySelectorAll('.is-open'), function (x) { x.classList.remove('is-open'); var r = x.querySelector(rowSel); if (r) r.setAttribute('aria-expanded', 'false'); });
    g.classList.toggle('is-open', open); item.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(function () { item.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 30);
    return true;
  }
  function goCat(sec, catId) {
    if (sec !== cur) setSheet(sec);
    setTimeout(function () { var c = $(catId); if (!c) return; openCat(c); c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, sec !== cur ? 450 : 0);
  }
  $('cvCrumb').addEventListener('click', function (e) { e.stopPropagation(); crumbMenu($('cvCrumbMenu').hidden); });
  $('cvCrumbMenu').addEventListener('click', function (e) {
    var lg = e.target.closest('[data-lang]');
    if (lg) { e.stopPropagation(); if (window.ROCE_I18N) window.ROCE_I18N.setLang(lg.dataset.lang); setTimeout(function () { crumbMenu(true); }, 0); return; }   // el menú sigue abierto, ya traducido
    e.stopPropagation();
    var sub = e.target.closest('.cv-cm-c'), i = e.target.closest('.cv-cm-i');
    if (sub) { crumbMenu(false); goCat(sub.dataset.sec, sub.dataset.cat); return; }
    if (!i || unfold(i, $('cvCrumbMenu'), '.cv-cm-i')) return;
    crumbMenu(false); if (i.dataset.sec !== cur) setSheet(i.dataset.sec); else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.addEventListener('click', function (e) { if (!$('cvCrumbMenu').hidden && !e.target.closest('#cvCrumbMenu')) crumbMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') crumbMenu(false); });
  $('cvAlDone').addEventListener('click', function () { $('cvSheet').close ? $('cvSheet').close() : $('cvSheet').removeAttribute('open'); });
  $('cvAlClear').addEventListener('click', function () { setF({ al: [], diet: [], ing: { m: F.ing.m, k: [] } }); });
  $('cvSheet').addEventListener('click', function (e) {
    if (e.target === this) { this.close(); return; }
    var cl = e.target.closest('[data-clear]');
    if (cl) { var w = cl.dataset.clear; setF({ al: w === 'al' ? [] : F.al, diet: w === 'diet' ? [] : F.diet, ing: { m: F.ing.m, k: w === 'ing' ? [] : F.ing.k } }); return; }
    var d = e.target.closest('[data-d]'), n = e.target.closest('[data-n]'), i = e.target.closest('[data-i]'), m = e.target.closest('[data-m]');
    if (d) setF({ al: F.al, diet: toggle(F.diet, d.dataset.d), ing: F.ing });
    else if (n) setF({ al: toggle(F.al, +n.dataset.n), diet: F.diet, ing: F.ing });
    else if (i) setF({ al: F.al, diet: F.diet, ing: { m: F.ing.m, k: toggle(F.ing.k, i.dataset.i) } });
    else if (m) setF({ al: F.al, diet: F.diet, ing: { m: m.dataset.m, k: F.ing.k } });
  });
  document.addEventListener('roce:lang', function () {
    var l = window.ROCE_I18N && window.ROCE_I18N.getLang();
    if (l && l !== L) { L = l; current = ''; render(); }
  });
  function goTo(secId, itemId) {
    closeMenu();
    if (secId !== cur) setSheet(secId);
    setTimeout(function () {
      var el = $(itemId); if (!el) return;
      var c = el.closest('.cv-cat'); if (c) openCat(c);
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('is-flash'); void el.offsetWidth; el.classList.add('is-flash');
      setTimeout(function () { el.classList.remove('is-flash'); }, 2600);
    }, 80);
  }
  window.CARTA_API = { D: D, ING: ING, DIETS: DIETS, RE: RE, F: function () { return F; }, L: function () { return L; }, tx: tx, esc: esc, money: money, als: als, norm: norm, analyze: analyze, goTo: goTo, openFilters: openAl, setF: function (x) { setF(x); } };
  /* ── Solo en móvil: deslizar a izquierda/derecha cambia de carta (Kitchen, Bakery, Coffee & Matcha, Juices, Drinks) ── */
  (function () {
    var mq = window.matchMedia('(max-width: 767px) and (pointer: coarse)');
    var x0 = 0, y0 = 0, t0 = 0, ok = false;
    function blocked(el) {
      // no se desliza dentro de fichas, menú, campos de texto ni zonas con desplazamiento horizontal propio
      if (!el || !el.closest) return false;
      if (el.closest('dialog, .cv-menu, input, textarea, select, [contenteditable], .ap-cartbar')) return true;
      for (var n = el; n && n !== document.body; n = n.parentElement) { if (n.scrollWidth > n.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(n).overflowX)) return true; }
      return false;
    }
    document.addEventListener('touchstart', function (e) {
      ok = mq.matches && e.touches.length === 1 && $('cvMenu').hidden && !blocked(e.target);
      if (!ok) return;
      var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now();
      if (x0 < 24) ok = false;   // el borde izquierdo es del gesto «atrás» del navegador
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (!ok) return; ok = false;
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Date.now() - t0 > 700 || Math.abs(dx) < 70 || Math.abs(dx) < 1.8 * Math.abs(dy)) return;
      var ids = D.sections.map(function (s) { return s.id; }), i = ids.indexOf(cur), n = i + (dx < 0 ? 1 : -1);
      if (i < 0 || n < 0 || n >= ids.length) return;
      setSheet(ids[n]);
    }, { passive: true });
  })();
  render();
  /* Sin menú de bienvenida: tras «¿Cómo lo quieres?» se ve directamente la carta (las demás, en «Menú»). */
  document.dispatchEvent(new Event('carta:ready'));
})();

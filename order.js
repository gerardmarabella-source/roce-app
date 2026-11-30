/* ROCE · App de pedidos (sobre la carta). Fase 1 · base: modo Mesa/Recoger, carrito y opciones de plato.
   Pendiente: registro, cobro con Redsys, envío del pedido, pantalla de cocina. */
(function () {
  'use strict';
  var D = window.CARTA, LS = 'roce_app_v1';
  var UI = {
    es: { mesa: 'A mesa', mesa_s: 'Te lo llevamos', recoger: 'Recoger', recoger_s: 'Pasa a por él', mesa_n: 'Escanea el QR de tu mesa', where: 'Mesa', pick: 'Recoger', view: 'Ver pedido', your: 'Tu pedido', how: '¿Cómo lo quieres?',
      choose: 'Elige', srv_h: 'Cómo lo quieres', srv_copa: 'Copa', srv_shot: 'Chupito', pick_mix: 'Elige la mezcla', pick_h: 'Elige {n} sabores', pick_left: 'Faltan {k}', extras: 'Extras', note: 'Nota para cocina', note_ph: 'Alguna alergia o petición especial…', note_bar: 'Nota para barra', add: 'Añadir', off: 'No disponible', close: 'Cerrar', pay: 'Pagar', soon: 'El pago llega en el siguiente paso.', empty: 'Todavía no has añadido nada.',
      pay_terms: 'Al pedir aceptas los', pay_terms_a: 'términos y condiciones', pm_big: 'Para pedidos de más de 150 € paga con tarjeta.', sum_h: 'Resumen', added: 'Añadido', undo: 'Deshacer', al_h: 'Alérgenos', paying: 'Preparando el pago…', pm_card: 'Tarjeta', pm_card_s: 'Pagas ahora, al instante', pm_table: 'Pagar en mesa', pm_table_s: 'Te cobra un camarero (efectivo o tarjeta)', rm: 'Quitar', paying_t: 'Enviando tu pedido…', ok_h_t: '¡Pedido enviado!', ok_p_t: 'Tu pedido ya está en cocina.', ok_s_sent: 'Enviado', ok_s_table_pay: 'En tu mesa y te cobramos', ok_total_t: 'A pagar en mesa', ok_pay_t: 'Un camarero te cobrará cuando te lo sirva. Puedes pagar en efectivo o con tarjeta.', e_pt_off: 'El pago en mesa no está disponible ahora. Paga con tarjeta.', e_pt_big: 'Para pedidos de más de 150 € el pago es con tarjeta.', e_pt_many: 'Ya tienes varios pedidos pendientes de cobro en esta mesa. Avisa a un camarero.', ok_h: '¡Pedido recibido!', ok_p: 'Tu pedido ya está en cocina.', ok_thanks: 'Gracias', ok_when: 'Hora', ok_total: 'Total', ok_s_paid: 'Pagado', ok_s_kitchen: 'En cocina', ok_s_table: 'En tu mesa', ok_s_pick: 'Listo para recoger', ok_mail: 'Te hemos enviado el resumen a', ok_help: '¿Algún problema con tu pedido?', ok_wa: 'Escríbenos por WhatsApp', ok_orders: 'Mis pedidos', ok_back: 'Volver a la carta', ok_wait: 'Estamos confirmando tu pago…', ok_ref: 'Pedido', ok_table: 'Te lo llevamos a la mesa', ok_pick: 'Pasa a recogerlo cuando te avisemos', ko_h: 'Pago no completado', ko_p: 'No se ha cobrado nada. Tu pedido sigue en el carrito para que lo intentes de nuevo.',
      e_closed: 'ya no está disponible ahora:', wl_h: '¿Cómo lo quieres?', wl_seat: 'Estoy en el local', wl_seat_s: 'Escanea el QR de tu mesa y te lo llevamos', wl_pick: 'Para recoger', wl_pick_s: 'Pídelo ahora y pásate a por ello', wl_skip: 'Solo quiero ver la carta', wl_change: 'Cambiar', e_pickup: 'Esa hora ya no está disponible. Elige otra.', e_unav: 'no está disponible:', e_table: 'No reconocemos esta mesa. Escanea de nuevo el QR de tu mesa o elige recoger.', e_pend: 'Tienes demasiados pedidos sin pagar. Espera unos minutos.', e_gen: 'No hemos podido preparar el pago. Inténtalo de nuevo.', e_net: 'Sin conexión. Inténtalo de nuevo.', e_dis: 'El pago online no está disponible ahora mismo. Pide en barra, por favor.',
      warn_h: 'Cuidado: alérgenos', warn_contains: 'contiene', warn_p: 'Son alérgenos que has marcado en tu perfil o en los filtros de la carta.', warn_team: 'Si lo pides, avisa también a nuestro equipo de tu alergia. ¿Quieres añadirlo igualmente?', warn_back: 'Volver', warn_ok: 'Añadir igualmente',
      pair_ing: 'Ingredientes', pair_al: 'Alérgenos',
      pair_h: '¿Algo para acompañar?', pair_all: 'Ver toda la carta de', pair_p: 'Esto le pega a tu', pair_no: 'No, gracias', pair_none: 'Continuar sin complementos', pair_go: 'Listo, continuar', pair_done: 'Listo',
      from: 'Desde las', from_tmr: 'Desde mañana a las', pn_shut_k: 'Pedidos por la app · 9:00 – 20:00', pn_kit_k: 'Brunch 9:00 – 12:30', pn_kit_h: 'Brunch terminado', pn_kit_p: 'Mañana, desde las 9:00.', pn_kit_more: 'Ahora puedes pedir', shut_btn: 'Ahora no se puede pedir', gate_h: 'Ahora estamos cerrados', gate_p: 'Abrimos en {t}. Los pedidos son de 9:00 a 20:00 (hora de España), pero puedes seguir viendo la carta.', gate_stay: 'Ver la carta', gate_leave: 'Salir', close_x: 'Cerrar aviso', open_am: 'Abrimos hoy a las 9:00', open_pm: 'Abrimos mañana a las 9:00', opens_in: 'Abrimos en {t}', closed_h: 'Cerrado ahora', closed_p: 'Se puede pedir de 9:00 a 20:00 (hora de España).', until: 'Hasta las', party: '¿Cuántos sois?', scan: 'Escanear el QR de la mesa', scan_t: 'Escanea el QR de tu mesa', scan_p: 'Apunta la cámara al código QR que hay en tu mesa.', scan_deny: 'No hemos podido abrir la cámara. Comprueba el permiso del navegador o escanea el QR con la cámara de tu móvil.', scan_bad: 'Ese código no es de una mesa de ROCE. Prueba con otro.', scan_chk: 'Comprobando la mesa…', scan_ok: 'Mesa reconocida', scan_other: 'Escanear otra mesa', prot: 'Más proteína', side: 'Acompañamientos', na: 'No disponible ahora', avail: 'Disponible', with_: 'Con', done: 'Hecho', w_pick: 'Para recoger', w_pick_s: 'Lo recoges en el local', w_table_s: 'Te lo llevamos a la mesa' },
    en: { mesa: 'At table', mesa_s: 'We bring it to you', recoger: 'Pick up', recoger_s: 'Come and get it', mesa_n: "Scan your table's QR", where: 'Table', pick: 'Pick up', view: 'View order', your: 'Your order', how: 'How do you want it?',
      choose: 'Choose', srv_h: 'How would you like it', srv_copa: 'Glass', srv_shot: 'Shot', pick_mix: 'Choose your mixer', pick_h: 'Choose {n} flavours', pick_left: '{k} to go', extras: 'Extras', note: 'Note for the kitchen', note_ph: 'Any allergy or special request…', note_bar: 'Note for the bar', add: 'Add', off: 'Unavailable', close: 'Close', pay: 'Pay', soon: 'Payment arrives in the next step.', empty: "You haven't added anything yet.",
      pay_terms: 'By ordering you accept the', pay_terms_a: 'terms and conditions', pm_big: 'For orders over €150 please pay by card.', sum_h: 'Summary', added: 'Added', undo: 'Undo', al_h: 'Allergens', paying: 'Preparing payment…', pm_card: 'Card', pm_card_s: 'Pay now, instantly', pm_table: 'Pay at the table', pm_table_s: 'A waiter charges you (cash or card)', rm: 'Remove', paying_t: 'Sending your order…', ok_h_t: 'Order sent!', ok_p_t: 'Your order is in the kitchen.', ok_s_sent: 'Sent', ok_s_table_pay: 'At your table, then we charge you', ok_total_t: 'To pay at the table', ok_pay_t: 'A waiter will charge you when serving. You can pay in cash or by card.', e_pt_off: 'Pay at the table is not available right now. Please pay by card.', e_pt_big: 'Orders over €150 must be paid by card.', e_pt_many: 'You already have several orders waiting to be paid at this table. Please call a waiter.', ok_h: 'Order received!', ok_p: 'Your order is in the kitchen.', ok_thanks: 'Thank you', ok_when: 'Time', ok_total: 'Total', ok_s_paid: 'Paid', ok_s_kitchen: 'In the kitchen', ok_s_table: 'At your table', ok_s_pick: 'Ready to collect', ok_mail: 'We have emailed the summary to', ok_help: 'Any problem with your order?', ok_wa: 'Message us on WhatsApp', ok_orders: 'My orders', ok_back: 'Back to the menu', ok_wait: 'Confirming your payment…', ok_ref: 'Order', ok_table: "We'll bring it to your table", ok_pick: "Come and pick it up when we let you know", ko_h: 'Payment not completed', ko_p: 'Nothing was charged. Your order is still in the cart so you can try again.',
      e_closed: 'is no longer available right now:', wl_h: 'How would you like it?', wl_seat: "I'm here", wl_seat_s: "Scan your table's QR and we'll bring it over", wl_pick: 'Pickup', wl_pick_s: 'Order now and come to collect it', wl_skip: 'Just browsing the menu', wl_change: 'Change', e_pickup: 'That pickup time is no longer available. Please choose another.', e_unav: 'is not available:', e_table: "We don't recognise this table. Scan your table's QR again or choose pick up.", e_pend: 'You have too many unpaid orders. Wait a few minutes.', e_gen: "We couldn't prepare the payment. Try again.", e_net: 'No connection. Try again.', e_dis: 'Online payment is not available right now. Please order at the counter.',
      warn_h: 'Careful: allergens', warn_contains: 'contains', warn_p: 'These are allergens you marked in your profile or in the menu filters.', warn_team: 'If you order it, please also tell our team about your allergy. Do you still want to add it?', warn_back: 'Back', warn_ok: 'Add anyway',
      pair_ing: 'Ingredients', pair_al: 'Allergens',
      pair_h: 'Something to go with it?', pair_all: 'See the full', pair_p: 'These go well with your', pair_no: 'No, thanks', pair_none: 'Continue without sides', pair_go: 'Done, continue', pair_done: 'Done',
      from: 'From', from_tmr: 'From tomorrow at', pn_shut_k: 'App orders · 9:00 – 20:00', pn_kit_k: 'Brunch 9:00 – 12:30', pn_kit_h: 'Brunch is over', pn_kit_p: 'Back tomorrow from 9:00.', pn_kit_more: 'You can order now', shut_btn: 'Ordering is closed', gate_h: "We're closed right now", gate_p: 'We open in {t}. Orders are from 9:00 to 20:00 (Spanish time), but you can keep browsing the menu.', gate_stay: 'See the menu', gate_leave: 'Leave', close_x: 'Dismiss', open_am: 'We open today at 9:00', open_pm: 'We open tomorrow at 9:00', opens_in: 'We open in {t}', closed_h: 'Closed right now', closed_p: 'You can order from 9:00 to 20:00 (Spanish time).', until: 'Until', party: 'How many of you?', scan: 'Scan the table QR', scan_t: 'Scan your table QR', scan_p: 'Point the camera at the QR code on your table.', scan_deny: "We couldn't open the camera. Check the browser permission or scan the QR with your phone camera.", scan_bad: "That code isn't a ROCE table. Try another one.", scan_chk: 'Checking the table…', scan_ok: 'Table recognised', scan_other: 'Scan another table', prot: 'More protein', side: 'Sides', na: 'Not available now', avail: 'Available', with_: 'With', done: 'Done', w_pick: 'Pickup', w_pick_s: 'You collect it at the venue', w_table_s: 'We bring it to your table' }
  };
  var S = { mode: 'recoger', mesa: '', mesaName: '', cart: [], party: 2, pm: 'card', pickup: '' };
  var B = window.ROCE_BACKEND;
  try { var sv = JSON.parse(localStorage.getItem(LS) || '{}'); S.cart = Array.isArray(sv.cart) ? sv.cart : []; S.mesa = sv.mesa || ''; S.mesaName = sv.mesaName || ''; S.party = Math.max(1, Math.min(20, +sv.party || 2)); S.mode = sv.mode || 'recoger'; S.pm = sv.pm === 'table' ? 'table' : 'card'; } catch (e) {}
  /* Lo que ya no se ofrece no se queda guardado en el pedido de nadie. */
  S.cart = S.cart.filter(function (l) { return (D.hidden || []).indexOf(String(l.item || '').split('|')[0]) === -1 && (D.hidden || []).indexOf(String(l.item || '')) === -1; });
  var q = new URLSearchParams(location.search);
  if (q.get('m')) { S.mesa = String(q.get('m')).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40); S.mesaName = ''; S.mode = S.mesa ? 'mesa' : 'recoger'; history.replaceState(null, '', '/' + location.hash); }
  var ret = q.get('pago') ? { st: q.get('pago'), ref: String(q.get('ref') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 12) } : null;
  if (ret) history.replaceState(null, '', '/' + location.hash);
  if (!S.mesa && S.mode === 'mesa') S.mode = 'recoger';
  function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }

  var $ = function (id) { return document.getElementById(id); };
  var L = function () { return document.documentElement.lang === 'en' ? 'en' : 'es'; };
  var t = function (k) { return UI[L()][k]; };
  var tx = function (o) { return o && typeof o === 'object' ? (o[L()] || o.es || '') : (o || ''); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var money = function (c) { return new Intl.NumberFormat(L() === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: 'EUR' }).format(c / 100); };
  var cents = function (n) { return Math.round(n * 100); };
  var extraPrice = function (p) { return typeof p === 'number' ? p : parseFloat(String(p).replace('+', '').replace(',', '.')) || 0; };

  /* Horarios por categoría (hora de Madrid) */
  var RULES = { 'Tostadas': { to: '12:30' }, 'Açaí & Yogur': { to: '12:30' }, 'Sándwiches': { to: '12:30' }, 'Pokes': { to: '12:30' }, 'Platos ROCE': { to: '12:30' }, 'Extras': { to: '12:30' }, 'Starters': { from: '12:00' }, 'Acompañamientos': { from: '12:00' } };
  var bk = function (b) { return b.key || b.title.es; };      // toda la comida (brunch) cierra a las 12:30; bebidas y café, todo el día
  function nowHM() { var p = {}; new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Madrid' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return p.hour + ':' + p.minute; }
  /* Horario general de la app: de 9:00 a 20:00, siempre hora de España (Madrid) aunque el móvil esté en otro país. Fuera de ese horario no se puede pedir
     (el servidor lo comprueba también: app_orders_store_hours). */
  var STORE = { from: '09:00', to: '20:00' };
  /* Lo dice el servidor (horario y días cerrados de RoceCover); mientras llega, o si falla, el horario de siempre. */
  var SHOP = null;   // { open, today: [minutos], tomorrow: [minutos], date, next_date }
  function toMin(hm) { return (+hm.slice(0, 2)) * 60 + (+hm.slice(3)); }
  function toHM(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function madridDate(add) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date(Date.now() + (add || 0) * 864e5)); }
  function localInfo() {
    var m = toMin(nowHM()), a = []; for (var x = 570; x <= 1200; x += 30) if (x >= m + 15) a.push(x);
    return { open: nowHM() >= STORE.from && nowHM() < STORE.to, today: a, tomorrow: [], date: madridDate(0), next_date: madridDate(1) };
  }
  function shop() { return SHOP || localInfo(); }
  function storeOpen() { return !!shop().open; }   // se puede pedir ya mismo
  /* Día que se ofrece para recoger: hoy mientras quede alguna hora (o se pueda pedir ya); si no, mañana. */
  function plan() {
    var i = shop(), now = toMin(nowHM()), today = i.date === madridDate(0) ? i.today.filter(function (m) { return m >= now + 15; }) : [];
    if (i.open) return { day: i.date, next: false, asap: true, slots: today };
    if (today.length) return { day: i.date, next: false, asap: false, slots: today };
    return { day: i.next_date, next: true, asap: false, slots: i.tomorrow || [] };
  }
  function canOrder() { return storeOpen() || (S.mode !== 'mesa' && plan().slots.length > 0); }   // ya, o programando la recogida
  function loadShop() {
    var A = window.ROCE_ACCT;
    return (A ? A.session() : Promise.resolve(null)).then(function (se) {   // con sesión: el equipo del panel puede probar aunque esté cerrado
      return fetch(B.url + '/rest/v1/rpc/app_store_info', { method: 'POST', headers: { apikey: B.anonKey, Authorization: 'Bearer ' + ((se && se.access_token) || B.anonKey), 'Content-Type': 'application/json' }, body: '{}' });
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !Array.isArray(j.today)) return;
      var changed = JSON.stringify(j) !== JSON.stringify(SHOP); SHOP = j; if (changed) mark();
    }).catch(function () { /* sin conexión: se queda el horario de siempre */ });
  }
  function open(b) { var r = RULES[bk(b)], n = nowHM(); return !r || !((r.from && n < r.from) || (r.to && n >= r.to)); }
  function hoursLabel(b) { var r = RULES[bk(b)]; return !r ? '' : r.from ? t('from') + ' ' + r.from : t('until') + ' ' + r.to; }

  /* Agotados: lo que el equipo apaga desde el panel (app_menu_items.active) */
  var soldOut = {}, dbPrice = {}, dbExtras = {};   /* dbPrice: precio vigente por producto (lo sincroniza Ágora; manda sobre el de menu.js) */
  var itemKey = function (b, it) { return bk(b) + '|' + (it.code || it.name); };
  function loadAvail() {
    fetch(B.url + '/rest/v1/app_menu_items?select=key,active,price_cents,extras', { headers: { apikey: B.anonKey, Authorization: 'Bearer ' + B.anonKey } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) { if (!rows) return; try { localStorage.setItem('roce_avail', JSON.stringify(rows)); } catch (e) {} paintAvail(rows); })
      .catch(function () {});
  }
  function paintAvail(rows) { soldOut = {}; rows.forEach(function (x) { if (x.active === false) soldOut[x.key] = true; if (typeof x.price_cents === 'number') dbPrice[x.key] = x.price_cents; if (Array.isArray(x.extras)) dbExtras[x.key] = x.extras; }); applyPrices(); mark();
  }
  function applyPrices() {
    D.sections.forEach(function (sec) { (sec.groups || []).forEach(function (g) { g.blocks.forEach(function (b) { (b.items || []).forEach(function (it) {
      var k = itemKey(b, it), c = dbPrice[k]; if (c != null && typeof it.price === 'number') it.price = c / 100;
      if (it.alt) { var c2 = dbPrice[itemKey(b, it.alt)]; if (c2 != null) it.alt.price = c2 / 100; }
      var ex = dbExtras[k]; if (ex && b.extras) ex.forEach(function (x) { b.extras.list.forEach(function (e) { if (e[0].es !== x.k || typeof x.cents !== 'number') return; if (typeof e[1] === 'number') e[1] = x.cents / 100; else if (typeof e[1] === 'string') e[1] = x.cents ? '+' + (x.cents / 100).toFixed(2).replace('.', ',') : ''; }); });
    }); }); }); });
  }
  window.ROCE_AVAIL = {
    item: function (b, it) { return (!storeOpen() || open(b)) && !soldOut[itemKey(b, it)]; },
    meal: function () { return nowHM() < '12:30' ? 'breakfast' : 'lunch'; },
    /* Todos los complementos disponibles ahora para un plato (con sus datos nutricionales): acompañamientos y más proteína. */
    addons: function (b) {
      var out = [];
      addonsFor(b).forEach(function (g) {
        var ab = addonBlock(g); if (!ab || (storeOpen() && !open(ab))) return;
        ab.items.forEach(function (p, k) { if (!soldOut[itemKey(ab, p)]) out.push({ grp: g.id, k: k, name: p.name, price: p.price, it: p, blk: ab }); });
      });
      return out;
    },
    suggest: function (b, okFn, o) {
      var out = [];
      addonsFor(b).forEach(function (g) {
        var ab = addonBlock(g); if (!ab || (storeOpen() && !open(ab))) return;
        if (g.id === 'prot' && !(o.protein || o.hungry)) return;
        if (g.id === 'side' && !o.hungry) return;
        for (var k = 0; k < ab.items.length; k++) { var p = ab.items[k]; if (soldOut[itemKey(ab, p)] || !okFn(p, ab)) continue; out.push({ grp: g.id, k: k, name: p.name, price: p.price }); break; }
      });
      return out;
    }
  };
  /* Complementos que se ofrecen (plegados) al pedir un plato: primero acompañamientos, luego más proteína. */
  var DUMB = '<svg class="cv-dumb" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12h9"/><rect x="4.5" y="7.5" width="3" height="9" rx="1"/><rect x="16.5" y="7.5" width="3" height="9" rx="1"/><path d="M2.5 10v4M21.5 10v4"/></svg>';
  var ADDON = [
    { id: 'side', key: 'Acompañamientos', label: 'side', forCats: ['Sándwiches', 'Pokes', 'Platos ROCE'] },
    { id: 'prot', key: 'Extras', label: 'prot', forCats: ['Tostadas', 'Sándwiches', 'Pokes', 'Platos ROCE'] }
  ];
  function addonBlock(g) { var f = null; D.sections.forEach(function (s) { s.groups.forEach(function (gr) { gr.blocks.forEach(function (x) { if (bk(x) === g.key) f = x; }); }); }); return f; }
  function addonsFor(b) { return ADDON.filter(function (g) { var ab = addonBlock(g); return ab && ab !== b && g.forCats.indexOf(bk(b)) !== -1; }); }
  /* Carta a la que pertenece un bloque: kitchen, bakery, coffee, fresh o drinks. */
  function sectionIdOf(b) { var f = ''; D.sections.forEach(function (s) { s.groups.forEach(function (g) { if (g.blocks.indexOf(b) !== -1) f = s.id; }); }); return f; }
  /* El texto de ayuda de la nota cambia según el producto: no se le sugiere «sin cebolla» a un café. */
  function noteTexts(b) {
    var k = sectionIdOf(b);
    return { title: (k === 'coffee' || k === 'fresh' || k === 'drinks' || k === 'wines' || k === 'spirits') ? t('note_bar') : t('note'), ph: t('note_ph') };
  }
  function blockOf(id) { var f = null; D.sections.forEach(function (s) { s.groups.forEach(function (g) { g.blocks.forEach(function (b) { if (b._id === id) f = b; }); }); }); return f; }

  /* Marca los platos fuera de horario cada vez que la carta se pinta */
  var userOpen = {}, initFold = {};
  document.addEventListener('click', function (e) { var t0 = e.target.closest('[data-toggle]'); if (t0) userOpen[t0.dataset.toggle] = true; }, true);
  /* Aviso general cuando la app está cerrada (fuera de 9:00-20:00, hora de España) */
  /* Un único bloque grande y claro (en vez de rayas y etiquetas por categoría). La carta se ve con su aspecto normal.
     - Fuera de horario de pedidos (antes de las 9:00 o desde las 20:00, hora de España): arriba de cualquier carta.
     - Brunch terminado (desde las 12:30): arriba de Cocina, con un botón para cada carta que sí se puede pedir.
     Solo se reescribe si cambia el texto: rehacerlo cada 5 segundos hacía parpadear la pantalla. */
  function fillPanel(el, k, h, p, buttons, label) {
    var html = '<small>' + esc(k) + '</small><h2>' + esc(h) + '</h2><p>' + esc(p) + '</p>' +
      (buttons ? '<div class="ap-panel-b"><small>' + esc(label) + '</small>' + buttons.map(function (x) { return '<button type="button" data-gosec="' + x[0] + '"><span>' + esc(x[1]) + '</span><i aria-hidden="true">→</i></button>'; }).join('') + '</div>' : '');
    if (el.dataset.msg !== html) { el.dataset.msg = html; el.innerHTML = html; }
  }
  function paintClosed() {
    var c = !storeOpen(); document.documentElement.classList.toggle('ap-shut', c);
    var el = $('apClosed');
    if (!el) { var st = $('cvSections'); if (!st) return; el = document.createElement('div'); el.id = 'apClosed'; el.className = 'ap-panel'; el.setAttribute('role', 'status'); st.parentNode.insertBefore(el, st); }
    el.hidden = !c; if (!c) return;
    var p = plan(), k = !p.slots.length ? 'none' : p.next ? 'tm' : 'td';
    el.dataset.short = ck('short_' + k);   // la línea corta que usa Ayuda
    fillPanel(el, t('pn_shut_k'), ck('pn_' + k + '_h'), ck(k === 'none' ? 'pn_none_p' : 'pn_can_p'));
  }
  /* ¿Toda la cocina fuera de hora (con la tienda abierta)? */
  function kitchenShut() {
    if (!storeOpen()) return false;
    var sec = D.sections.filter(function (x) { return x.id === 'kitchen'; })[0]; if (!sec) return false;
    var blocks = []; sec.groups.forEach(function (g) { g.blocks.forEach(function (b) { if (!b.view) blocks.push(b); }); });
    return blocks.length > 0 && blocks.every(function (b) { return !open(b); });
  }
  function paintKitchen() {
    var pg = document.getElementById('pg-kitchen'); if (!pg) return;
    var box = pg.querySelector('.cv-paper-in') || pg, el = pg.querySelector('.ap-panel-kit'), c = kitchenShut();
    pg.classList.toggle('ap-kit-shut', c);
    if (!c) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.className = 'ap-panel ap-panel-kit'; el.setAttribute('role', 'status'); box.insertBefore(el, box.firstChild); }
    /* Un botón por cada carta en la que sí se puede pedir ahora (las de «muy pronto» no) */
    var rest = D.sections.filter(function (x) { return x.id !== 'kitchen' && !x.soon; }).map(function (x) { return [x.id, tx(x.title)]; });
    fillPanel(el, t('pn_kit_k'), t('pn_kit_h'), t('pn_kit_p'), rest, t('pn_kit_more'));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-gosec]'); if (!b) return;
    var nav = document.querySelector('#cvFootNav .cv-fn[data-sec="' + b.dataset.gosec + '"]'); if (nav) nav.click(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  function mark() {
    paintClosed();
    paintKitchen();
    var kitShut = kitchenShut();
    [].forEach.call(document.querySelectorAll('.cv-cat'), function (sec) {
      var b = blockOf(sec.id); if (!b) return; var shut = !storeOpen(), ok = shut || open(b);   /* tienda cerrada: se enseña toda la carta a pleno contraste (el aviso de horario va una sola vez arriba) */
      /* Cerrado (fuera de 9:00-20:00): todas las tarjetas de categoría quedan plegadas; se pueden abrir para mirar la carta. */
      /* «Más proteína» es un complemento: sale plegada de entrada (una sola vez; después manda lo que haga la persona). */
      var foldNow = b.key === 'Extras' && !initFold[sec.id]; if (b.key === 'Extras') initFold[sec.id] = true;
      /* Se pliega una sola vez (al pintarse fuera de hora o al pasar a estarlo); si la persona la abre, desde donde sea, se queda abierta. */
      var foldShut = !ok && !sec.dataset.autofold; sec.dataset.autofold = ok ? '' : '1';
      if ((foldShut || foldNow) && !userOpen[sec.id]) { sec.classList.add('is-closed'); var hh = sec.querySelector('.cv-cat-h'); if (hh) hh.setAttribute('aria-expanded', 'false'); }
      [].forEach.call(sec.querySelectorAll('.cv-item'), function (li) {
        if (b.view) { li.setAttribute('data-view', ''); return; }   /* carta de consulta (vinos): se ve, pero no se pide desde la app */
        var mm = /^it-(.+)-(\d+)$/.exec(li.id || ''), it = mm && b.items[+mm[2]], sold = !!(it && soldOut[itemKey(b, it)]);
        var pe = it && typeof it.price === 'number' && li.querySelector('.cv-price'), pt = pe && it.price.toFixed(2).replace('.', ',') + ' €'; if (pe && pe.textContent !== pt) pe.textContent = pt;
        if (ok && !sold) { li.removeAttribute('data-off'); li.removeAttribute('data-sold'); } else { li.setAttribute('data-off', ''); if (sold) li.setAttribute('data-sold', ''); else li.removeAttribute('data-sold'); }
      });
      /* Si toda la cocina está cerrada lo explica el bloque de arriba. Solo una categoría suelta fuera de hora lleva su etiqueta. */
      var told = kitShut && !!sec.closest('#pg-kitchen');
      sec.classList.toggle('is-na', !ok && !told);
      sec.classList.remove('is-shut');
      var h = sec.querySelector('.ap-hours'), lab = ok || told ? '' : hoursLabel(b);
      if (!lab && h) { h.remove(); h = null; }
      if (lab && !h) { h = document.createElement('span'); h.className = 'ap-hours'; }
      if (h) {
        var txt = t('avail') + ' ' + lab.toLowerCase();
        h.classList.add('is-na'); if (h.textContent !== txt) h.textContent = txt;
        if (sec.firstChild !== h) sec.insertBefore(h, sec.firstChild);   // solo se mueve si no está ya en su sitio: moverlo cada 5 segundos hacía parpadear la pantalla
      }
    });
  }
  new MutationObserver(function () { mark(); }).observe($('cvSections'), { childList: true });

  /* Modo (mesa / recoger) en la barra */
  var mesaLabel = function () { return S.mesaName || S.mesa; };
  /* El modo (recoger / mesa) como botón bien visible: icono + texto + flecha, con zona de toque de 40 px. */
  function paintMode() {
    var mesa = S.mode === 'mesa', ic = mesa ? '<path d="M3 9h18M5 9v10M19 9v10M7 9V5h10v4"/>' : '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>';
    var topEl = $('top'); if (topEl) topEl.classList.toggle('is-mesa', mesa);
    $('apModeBtn').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic + '</svg><span>' + esc(mesa ? t('where') + ' ' + mesaLabel() : L() === 'en' ? 'For pickup' : 'Para recoger') + '</span><svg class="ap-mode-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  }
  new MutationObserver(function () { paintMode(); paintBar(); mark(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* Diálogo común */
  var dlg = $('apDlg'), cur = null, view = '';
  function show(html) { $('apDlgIn').innerHTML = html; if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); } var bx = $('apDlgIn'); bx.setAttribute('tabindex', '-1'); try { bx.focus({ preventScroll: true }); } catch (e) {} var b = dlg.querySelector('.cv-sheet-body'); if (b) b.scrollTop = 0; }
  function hide() { cfClear(); if (dlg.open) dlg.close(); view = ''; cur = null; }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) hide(); });

  function openMode() {
    view = 'mode';
    var svg = function (d) { return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var icT = svg('<path d="M3 9h18M5 9v10M19 9v10M7 9V5h10v4"/>'), icB = svg('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>');
    var opt = function (attr, on, ic, b, sm) { return '<button type="button" role="radio" aria-checked="' + on + '" class="ap-pm-o' + (on ? ' is-on' : '') + '" ' + attr + '>' + ic + '<span><b>' + b + '</b><small>' + sm + '</small></span><i></i></button>'; };
    var mesaOpt = S.mesa
      ? opt('data-mode="mesa"', S.mode === 'mesa', icT, t('mesa'), t('where') + ' ' + esc(mesaLabel()) + ' · ' + t('mesa_s')) + '<button type="button" class="ap-scanbtn" data-scan>' + t('scan_other') + '</button>'
      : opt('data-scan', false, icT, t('mesa'), t('scan'));
    show('<h2>' + t('how') + '</h2><div class="cv-sheet-body"><div class="ap-pm ap-md" role="radiogroup" aria-label="' + esc(t('how')) + '">' + mesaOpt +
      opt('data-mode="recoger"', S.mode === 'recoger', icB, t('recoger'), t('recoger_s')) + '</div></div>' +
      '<div class="cv-sheet-actions"><button type="button" class="cv-solid" data-close>' + t('done') + '</button></div>');
  }

  /* ── Escáner de QR de la mesa (cámara) ── */
  var scan = { stream: null, iv: 0, on: false, lib: null };
  function loadJsQR() {
    if (window.jsQR) return Promise.resolve();
    if (scan.lib) return scan.lib;
    scan.lib = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '/assets/js/jsQR.js?v=1'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return scan.lib;
  }
  function codeFromText(txt) {
    txt = String(txt || '').trim();
    try {
      var u = new URL(txt), m = u.pathname.match(/^\/mesa\/([A-Za-z0-9_-]{1,40})\/?$/);
      if (m) return m[1];
      var q = u.searchParams.get('m'); if (q) return q.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
    } catch (e) { /* no es una dirección */ }
    return /^[A-Za-z0-9_-]{6,40}$/.test(txt) ? txt : '';
  }
  function stopScan() {
    scan.on = false; if (scan.iv) clearInterval(scan.iv); scan.iv = 0;
    if (scan.stream) { scan.stream.getTracks().forEach(function (tr) { tr.stop(); }); scan.stream = null; }
  }
  dlg.addEventListener('close', stopScan);
  function scanMsg(txt, ok) { var e = document.getElementById('apScanMsg'); if (e) { e.textContent = txt || ''; e.className = 'ap-msg' + (ok ? ' is-ok' : ''); } }
  function openScan() {
    view = 'scan';
    show('<h2>' + t('scan_t') + '</h2><div class="cv-sheet-body"><div class="ap-scan"><video id="apVid" playsinline muted autoplay></video><i class="ap-scan-frame"></i></div><p>' + t('scan_p') + '</p><p class="ap-msg" id="apScanMsg"></p></div>' +
      '<div class="cv-sheet-actions"><button type="button" class="cv-solid" data-close>' + t('close') + '</button></div>');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { scanMsg(t('scan_deny')); return; }
    Promise.all([loadJsQR(), navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })]).then(function (r) {
      if (view !== 'scan' || !dlg.open) { r[1].getTracks().forEach(function (tr) { tr.stop(); }); return; }
      scan.stream = r[1]; scan.on = true;
      var v = document.getElementById('apVid'); v.srcObject = r[1]; v.setAttribute('playsinline', ''); v.play().catch(function () {});
      var cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
      scan.iv = setInterval(function () {
        if (!scan.on || v.readyState < 2 || !v.videoWidth) return;
        var w = Math.min(640, v.videoWidth), h = Math.round(v.videoHeight * w / v.videoWidth); cv.width = w; cv.height = h;
        cx.drawImage(v, 0, 0, w, h);
        var res = window.jsQR(cx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });
        if (!res || !res.data) return;
        var code = codeFromText(res.data);
        if (!code) { scanMsg(t('scan_bad')); return; }
        scan.on = false; scanMsg(t('scan_chk'), true);
        S.mesa = code; S.mesaName = ''; S.mode = 'mesa'; save();
        resolveTable().then(function (ok) {
          if (ok === false) { scan.on = true; scanMsg(t('scan_bad')); return; }
          stopScan(); paintMode(); gateDone(); toast(t('scan_ok') + ' · ' + t('where') + ' ' + mesaLabel()); hide();
        });
      }, 150);
    }).catch(function () { scanMsg(t('scan_deny')); });
  }
  /* Plato */
  /* Platos de «elige N» (El Trío): el cliente reparte N unidades entre los sabores (variants); la variante que viaja al servidor es el reparto, p. ej. «2× Pollo + 1× Costilla». */
  function mixDefault(it) { if (!it.pick || !it.variants) return null; var m = it.variants.map(function () { return 0; }); for (var i = 0; i < it.pick; i++) m[i % m.length]++; return m; }
  function mixSum() { return cur.mix ? cur.mix.reduce(function (a, b) { return a + b; }, 0) : 0; }
  function mixStr() { return cur.it.variants.map(function (v, k) { return cur.mix[k] ? cur.mix[k] + '× ' + v.name : ''; }).filter(Boolean).join(' + '); }
  /* Una mezcla con suplemento (Red Bull) marca por dentro el extra del mismo nombre: el precio y Ágora lo reciben igual que antes. */
  function syncAddin() {
    cur.extras = [];
    var v = cur.it.variants && cur.variant >= 0 ? cur.it.variants[cur.variant] : null;
    if (v && v.addin && cur.b.extras) cur.b.extras.list.forEach(function (e, k) { if (e[0].es === v.addin) cur.extras.push(k); });
  }
  function curVar() { return cur.it.pick ? mixStr() : (cur.variant >= 0 ? cur.it.variants[cur.variant].name : ''); }
  function soldTxt() { return L() === 'en' ? 'Sold out for today' : 'Agotado por hoy'; }
  /* Añadir directo: solo platos sin variantes, sin «elige N» y sin mezcla/serving obligatorio. Devuelve false si hay que abrir el plato. */
  function quickAdd(li) {
    var m = /^it-(.+)-(\d+)$/.exec(li.id || ''); if (!m) return false; var b = blockOf(m[1]); if (!b) return false; var it = b.items[+m[2]];
    if (!it || it.variants || it.pick || it.req || it.alt || !canOrder() || (storeOpen() && !open(b)) || soldOut[itemKey(b, it)]) return false;
    cur = { b: b, it: it, base: it, srv: 'copa', qty: 1, variant: -1, mix: null, extras: [], sel: { side: [], prot: [] }, openG: { side: false, prot: false }, note: '', ok: true, sold: false };
    var snap = JSON.stringify(S.cart), go = function () { addToCart(); toastUndo(t('added') + ' · ' + it.name, function () { S.cart = JSON.parse(snap); save(); paintBar(); }); try { if (navigator.vibrate) navigator.vibrate(8); } catch (x) { /* sin vibración */ } };
    var hh = itemAllergenHits(); if (hh.length) warnAllergens(it.name, hh, function () { hide(); }, go); else go();
    return true;
  }
  function toastUndo(msg, undo) {
    var d = document.getElementById('apToast'); if (!d) { d = document.createElement('div'); d.id = 'apToast'; d.className = 'ap-toast'; d.setAttribute('role', 'status'); document.body.appendChild(d); }
    var MS = 4200;
    d.innerHTML = '<span></span><button type="button">' + esc(t('undo')) + '</button><i class="ap-toast-bar" style="animation-duration:' + MS + 'ms"></i>'; d.firstChild.textContent = msg; d.classList.add('is-on', 'has-act');
    d.querySelector('button').onclick = function () { undo(); d.classList.remove('is-on', 'has-act'); };
    clearTimeout(toastT); toastT = setTimeout(function () { d.classList.remove('is-on', 'has-act'); }, MS);
  }
  function openItem(li) {
    var m = /^it-(.+)-(\d+)$/.exec(li.id || ''); if (!m) return; var b = blockOf(m[1]); if (!b) return; var it = b.items[+m[2]];
    cur = { b: b, it: it, base: it, srv: 'copa', qty: 1, variant: it.variants && !it.pick ? (it.req ? -1 : 0) : -1, mix: mixDefault(it), extras: [], sel: { side: [], prot: [] }, openG: { side: false, prot: false }, note: '', ok: (open(b) || !storeOpen()) && !soldOut[itemKey(b, it)], sold: !!soldOut[itemKey(b, it)] }; view = 'item'; paintItem();
  }
  function unit() { var u = cents(cur.it.price); if (cur.b.extras) cur.b.extras.list.forEach(function (e, k) { if (cur.extras.indexOf(k) !== -1) u += cents(extraPrice(e[1])); }); return u; }
  function protTotal() { var s = 0; ADDON.forEach(function (g) { var ab = addonBlock(g); if (ab) (cur.sel[g.id] || []).forEach(function (k) { s += cents(ab.items[k].price); }); }); return s; }
  function keepNote() { var n = $('apNote'); if (n) cur.note = n.value; }
  /* Venta cruzada de comida («Completa tu plato»): extras del plato, acompañamientos y más proteína como fichas que se marcan con un toque y suman al precio.
     Después de pulsar «Añadir» sigue saliendo «Para acompañar» con las bebidas. */
  var FOOD = ['Tostadas', 'Açaí & Yogur', 'Sándwiches', 'Starters', 'Pokes', 'Platos ROCE'];
  function isFood(b) { return FOOD.indexOf(bk(b)) !== -1; }
  var SIDE_IC = '<svg class="ap-xs-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10h12l-1.5 10h-9L6 10Z"/><path d="M9 10V4M12 10V3M15 10V5"/></svg>';
  var PLUS_IC = '<svg class="ap-xs-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';
  /* Emoji del producto delante de cada ficha («🥓 Bacon»); si no hay uno propio, el icono del grupo */
  var EMOJI = [['bacon', '🥓'], ['jamon', '🍖'], ['aguacate', '🥑'], ['salmon', '🍣'], ['atun', '🐟'], ['huevo', '🥚'], ['falafel', '🧆'], ['cottage', '🧀'], ['pollo', '🍗'], ['ternera', '🥩'], ['entrecot', '🥩'], ['hummus', '🥣'], ['patata', '🍟'], ['garbanzo', '🥣'], ['frijol', '🫘'], ['maiz', '🌽'], ['boniato', '🍠'], ['fruta', '🍓'], ['granola', '🌾'], ['cacahuete', '🥜'], ['egg', '🥚'], ['chicken', '🍗'], ['beef', '🥩'], ['potato', '🍟'], ['fries', '🍟'], ['corn', '🌽'], ['beans', '🫘'], ['avocado', '🥑'], ['peanut', '🥜'], ['ham', '🍖'], ['tuna', '🐟'], ['salmon', '🍣']];
  function emojiFor(name) { var n = String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); for (var i = 0; i < EMOJI.length; i++) if (n.indexOf(EMOJI[i][0]) !== -1) return EMOJI[i][1]; return ''; }
  var PROT_IC = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 12h9"/><rect x="4.5" y="7.5" width="3" height="9" rx="1"/><rect x="16.5" y="7.5" width="3" height="9" rx="1"/><path d="M2.5 10v4M21.5 10v4"/></svg>';
  var SIDE_IC_S = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10h12l-1.5 10h-9L6 10Z"/><path d="M9 10V4M12 10V3M15 10V5"/></svg>';
  function crossSell() {
    var b = cur.b, en = L() === 'en', can = cur.ok, out = '';
    var chip = function (attr, val, label, price, on, off, img, grp) {
      return '<button type="button" class="ap-chip" ' + attr + '="' + val + '" aria-pressed="' + (!!on) + '"' + (off ? ' disabled' : '') + '>' + (emojiFor(label) ? '<span class="ap-chip-e" aria-hidden="true">' + emojiFor(label) + '</span>' : img ? '<img class="ap-chip-i" src="' + esc(img) + '" alt="" loading="lazy">' : (grp ? '<span class="ap-chip-ic" aria-hidden="true">' + (grp === 'prot' ? PROT_IC : SIDE_IC_S) + '</span>' : '')) + '<span>' + esc(label) + '</span>' + (price ? '<b>+' + money(cents(price)) + '</b>' : '') + '<i aria-hidden="true"></i></button>';
    };
    var group = function (icon, title, body) { return '<div class="ap-xs-g"><p class="ap-xs-t">' + icon + esc(title) + '</p>' + body + '</div>'; };
    if (isFood(b) && b.extras && !b.extras.auto) {
      out += group(PLUS_IC, tx(b.extras.title), '<div class="ap-chips">' + b.extras.list.map(function (e, k) { return chip('data-x', k, tx(e[0]), extraPrice(e[1]), cur.extras.indexOf(k) !== -1, !can, e[2]); }).join('') + '</div>');
    }
    addonsFor(b).forEach(function (g) {
      var ab = addonBlock(g), sel = cur.sel[g.id], ic = g.id === 'prot' ? DUMB.replace('class="cv-dumb"', 'class="ap-xs-ic"').replace('width="22" height="22"', 'width="20" height="20"') : SIDE_IC;
      if (!open(ab) && storeOpen()) { out += group(ic, t(g.label), '<p class="ap-xs-na">' + esc(t('avail') + ' ' + hoursLabel(ab).toLowerCase()) + '</p>'); return; }
      out += group(ic, t(g.label), '<div class="ap-chips">' + ab.items.map(function (p, k) { var sold = soldOut[itemKey(ab, p)]; return chip('data-pr', g.id + ':' + k, p.name + (sold ? ' · ' + (en ? 'sold out' : 'agotado') : ''), p.price, sel.indexOf(k) !== -1, !can || sold, null, g.id); }).join('') + '</div>');
    });
    return out ? '<section class="ap-xs"><h3 class="ap-xs-h">' + (en ? 'Complete your dish' : 'Completa tu plato') + '</h3>' + out + '</section>' : '';
  }
  /* Ficha del plato (estilo carta moderna): flecha de volver, foto grande, «CATEGORÍA · código», nombre grande, precio y, más abajo, «Por ración» con las cuatro cifras */
  /* Nombre de la categoría en singular para la ficha del plato («Tostadas» → «Tostada») */
  var SINGULAR = { 'Tostadas': 'Tostada', 'Sándwiches': 'Sándwich', 'Starters': 'Starter', 'Pokes': 'Poke', 'Platos ROCE': 'Plato ROCE', 'Acompañamientos': 'Acompañamiento', 'Cafés': 'Café', 'Matcha & Tés': 'Matcha & Té', 'Smoothies': 'Smoothie', 'Zumos naturales': 'Zumo natural', 'Aguas': 'Agua', 'Refrescos': 'Refresco', 'Cervezas': 'Cerveza', 'Dobles': 'Doble', 'Vermuts': 'Vermut', 'Energéticas': 'Energética', 'Vinos': 'Vino', 'Por copas': 'Por copa', 'Blancos': 'Blanco', 'Espumosos': 'Espumoso', 'Tintos': 'Tinto', 'Ginebras': 'Ginebra', 'Licores': 'Licor', 'Otros chupitos': 'Chupito', 'Comidas': 'Comida',
    'Toasts': 'Toast', 'Sandwiches': 'Sandwich', 'ROCE plates': 'ROCE plate', 'Sides': 'Side', 'Coffees': 'Coffee', 'Matcha & Teas': 'Matcha & Tea', 'Fresh juices': 'Fresh juice', 'Soft drinks': 'Soft drink', 'Beers': 'Beer', 'Large beers': 'Large beer', 'Vermouths': 'Vermouth', 'Energy drinks': 'Energy drink', 'Wines': 'Wine', 'By the glass': 'By the glass', 'Whites': 'White', 'Reds': 'Red', 'Liqueurs': 'Liqueur', 'Other shots': 'Shot', 'Lunch': 'Lunch' };
  function singular(n) { return SINGULAR[n] || n; }
  function itemHead() {
    var it = cur.it, b = cur.b, en = L() === 'en', back = '<button type="button" class="ap-back" data-close aria-label="' + (en ? 'Back' : 'Volver') + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>';
    var cat = b.title ? singular(tx(b.title)) : '', code = it.code && it.code !== it.name ? it.code : '', eyebrow = [cat, code].filter(Boolean).join(' · ');
    var pr = typeof it.price === 'number' && !cur.base.alt ? '<p class="ap-bigprice">' + money(cents(it.price)) + '</p>' : '';
    return (it.img ? '<div class="ap-hero"><img class="ap-photo" src="' + esc(it.img) + '" alt="' + esc(it.name) + '">' + back + '</div>' : '<div class="ap-topbar">' + back + '</div>') +
      '<div class="cv-sheet-body">' + (eyebrow ? '<p class="ap-eyebrow">' + esc(eyebrow) + '</p>' : '') + '<h2 class="ap-title">' + esc(cur.base.name) + '</h2>' + pr;
  }
  /* Alérgenos que aportan los extras, acompañamientos y proteína elegidos */
  function addedAl() {
    var b = cur.b, out = [];
    if (isFood(b) && b.extras && !b.extras.auto) cur.extras.forEach(function (k) { var e = b.extras.list[k]; if (e && e[4]) out = out.concat(e[4]); });
    ADDON.forEach(function (g) { var ab = addonBlock(g); if (!ab) return; (cur.sel[g.id] || []).forEach(function (k) { var p = ab.items[k]; if (p && p.al) out = out.concat(p.al); }); });
    return uniq(out);
  }
  function alFold(it) {
    if (!D.allergens) return '';
    var en = L() === 'en', base = it.al || [], add = addedAl().filter(function (n) { return base.indexOf(n) === -1; }), opn = cur.openG.al;
    var nm = function (list) { return D.allergens.filter(function (a) { return list.indexOf(a.n) !== -1; }).map(function (a) { return a[L()] || a.es; }); };
    var bn = nm(base), an = nm(add);
    if (!bn.length && !an.length) return '';
    return '<section class="cv-fs"><button type="button" class="ap-fold" data-fold="al" aria-expanded="' + !!opn + '"><span>' + t('al_h') + (an.length ? '<b class="cnt">+' + an.length + '</b>' : '') + '</span><i></i></button>' +
      (opn ? '<div class="ap-fold-body">' + (bn.length ? '<p class="ap-alnames">' + esc(bn.join(' · ')) + '</p>' : '') + (an.length ? '<p class="ap-alnames ap-aladd"><b>' + (en ? 'Added by your extras' : 'Añadidos por tus extras') + ':</b> ' + esc(an.join(' · ')) + '</p>' : '') + '</div>' : '') + '</section>';
  }
  /* Valores nutricionales de lo elegido: plato + extras + acompañamientos + proteína (aproximado) */
  function selNut() {
    var it = cur.it, b = cur.b; if (!it.nut) return null;
    var tot = it.nut.slice(0, 4).map(Number), extra = false, miss = false;
    function add(n) { extra = true; if (!n) { miss = true; return; } for (var i = 0; i < 4; i++) tot[i] += Number(n[i]) || 0; }
    if (isFood(b) && b.extras && !b.extras.auto) cur.extras.forEach(function (k) { var e = b.extras.list[k]; if (e) add(e[3]); });
    ADDON.forEach(function (g) { var ab = addonBlock(g); if (!ab) return; (cur.sel[g.id] || []).forEach(function (k) { var p = ab.items[k]; if (p) add(p.nut); }); });
    return { n: tot.map(function (v) { return Math.round(v); }), extra: extra, miss: miss };
  }
  /* Información nutricional por ración en la ficha del plato (la lista lleva solo kcal y proteína); se actualiza al marcar extras */
  function nutBlock(it) {
    var sn = selNut(); if (!sn) return '';
    var en = L() === 'en', lab = en ? ['Energy', 'Protein', 'Carbs', 'Fat'] : ['Energía', 'Proteína', 'Hidratos', 'Grasas'], un = [' kcal', ' g', ' g', ' g'], est = it.nutEst || sn.extra;
    return '<section class="ap-nutb" aria-label="' + (en ? 'Nutrition per serving' : 'Información nutricional por ración') + '"><h3>' + (en ? 'Per serving' : 'Por ración') + (sn.extra ? (en ? ' · with your extras' : ' · con tus extras') : '') + '</h3><div class="ap-nutr">' + sn.n.map(function (v, k) { return '<div><b>' + (est && !k ? '≈' : '') + v + un[k] + '</b><span>' + lab[k] + '</span></div>'; }).join('') + '</div>' + (sn.extra ? '<p class="ap-nutn">' + (en ? '≈ Approximate values including what you have chosen' : '≈ Valores aproximados con lo que has elegido') + (sn.miss ? (en ? ' (some items have no data)' : ' (algún extra sin datos)') : '') + '.</p>' : '') + '</section>';
  }
  function paintItem() {
    var it = cur.it, b = cur.b, h = itemHead() + (cur.ok ? '' : '<p class="ap-na">' + esc(cur.sold ? soldTxt() : t('avail') + ' ' + hoursLabel(b).toLowerCase()) + '</p>') + (it.es ? '<p>' + esc(tx({ es: it.es, en: it.en })) + '</p>' : '') + (it.tag && !cur.base.alt ? '<p class="ap-meta">' + esc(tx(it.tag)) + '</p>' : '') + (it.desc ? '<p>' + esc(tx(it.desc)) + '</p>' : '') + (it.kw ? '<p class="ap-kw">' + esc(tx(it.kw)) + '</p>' : '') + crossSell() + nutBlock(it);
    if (cur.ok && cur.base.alt) h += '<section class="cv-fs"><h3>' + t('srv_h') + '</h3>' + [['copa', t('srv_copa'), cur.base.price], ['shot', t('srv_shot'), cur.base.alt.price]].map(function (o) { return '<button type="button" class="cv-pick" data-srv="' + o[0] + '" aria-pressed="' + (cur.srv === o[0]) + '"><i class="cv-radio"></i><span>' + o[1] + ' · ' + money(cents(o[2])) + '</span></button>'; }).join('') + '</section>';
    if (it.variants && it.pick) h += '<section class="cv-fs ap-mix"><h3>' + esc(t('pick_h').replace('{n}', it.pick)) + ' · ' + mixSum() + '/' + it.pick + '</h3>' + it.variants.map(function (v, k) { return '<div class="ap-mix-row"><div><b>' + esc(v.name) + '</b><span>' + esc(tx({ es: v.es, en: v.en })) + '</span></div><div class="ap-qty"><button type="button" data-mx="' + k + ':-1" aria-label="-"' + (cur.mix[k] ? '' : ' disabled') + '>−</button><b>' + cur.mix[k] + '</b><button type="button" data-mx="' + k + ':1" aria-label="+"' + (mixSum() >= it.pick ? ' disabled' : '') + '>+</button></div></div>'; }).join('') + '</section>';
    else if (it.variants) h += '<section class="cv-fs"><h3>' + (it.vh ? esc(tx(it.vh)) : t('choose')) + '</h3>' + it.variants.map(function (v, k) { return '<button type="button" class="cv-pick" data-v="' + k + '" aria-pressed="' + (cur.variant === k) + '"><i class="cv-radio"></i><span>' + esc(v.name) + (v.note ? ' <em class="ap-vn">' + esc(v.note) + '</em>' : '') + '</span></button>'; }).join('') + '</section>';
    if (cur.ok && b.extras && !b.extras.auto && cur.srv !== 'shot' && !isFood(b)) h += '<section class="cv-fs"><h3>' + esc(tx(b.extras.title)) + '</h3>' + b.extras.list.map(function (e, k) { var p = extraPrice(e[1]); return '<button type="button" class="cv-pick" data-x="' + k + '" aria-pressed="' + (cur.extras.indexOf(k) !== -1) + '"><i class="cv-radio"></i>' + (e[2] ? '<img class="ap-xth" src="' + esc(e[2]) + '" alt="" loading="lazy">' : '') + '<span>' + esc(tx(e[0])) + '</span>' + (p ? '<span class="ap-pick-price">+' + money(cents(p)) + '</span>' : '') + '</button>'; }).join('') + '</section>';
    h += alFold(it);
    var nt = noteTexts(b);
    if (cur.ok) h += '<section class="cv-fs"><h3>' + nt.title + '</h3><textarea class="ap-note" id="apNote" maxlength="200" placeholder="' + esc(nt.ph) + '">' + esc(cur.note) + '</textarea></section>';
    h += (cur.ok ? '<div class="ap-qty"><button type="button" data-q="-1" aria-label="-">−</button><b>' + cur.qty + '</b><button type="button" data-q="1" aria-label="+">+</button></div>' : '') + '</div>';
    h += '<div class="cv-sheet-actions ap-act1"><button type="button" class="cv-solid" data-addcart' + (canOrder() && cur.ok && (!it.pick || mixSum() === it.pick) && !(it.req && cur.variant < 0) ? '' : ' disabled') + '>' + (!canOrder() ? t('shut_btn') : !cur.ok ? (cur.sold ? soldTxt() : kitchenShut() && FOOD.indexOf(bk(cur.b)) !== -1 ? t('from_tmr') + ' 9:00' : t('off')) : (it.pick && mixSum() !== it.pick ? t('pick_left').replace('{k}', it.pick - mixSum()) : (it.req && cur.variant < 0) ? t('pick_mix') : t('add') + ' · ' + money((unit() + protTotal()) * cur.qty))) + '</button></div>';
    var sc = (dlg.querySelector('.cv-sheet-body') || {}).scrollTop || 0; show(h); var bd = dlg.querySelector('.cv-sheet-body'); if (bd) bd.scrollTop = sc;
  }
  function addToCart(quiet) {
    if (dlg.open) keepNote();   /* con la hoja cerrada no se lee: quedaría la nota del plato anterior */
    var it = cur.it, b = cur.b, key = [bk(b), it.name, curVar(), cur.extras.slice().sort().join('+'), cur.sel.side.slice().sort().join('+'), cur.sel.prot.slice().sort().join('+'), cur.note].join('|'), parts = [];
    if (curVar()) parts.push(curVar()); cur.extras.forEach(function (k) { if (tx(b.extras.list[k][0]) !== curVar()) parts.push('+ ' + tx(b.extras.list[k][0])); });
    var f = S.cart.filter(function (l) { return l.key === key; })[0];
    if (f) f.qty += cur.qty; else S.cart.push({ key: key, item: bk(b) + '|' + (it.code || it.name), name: it.name, variant: curVar(), extras: cur.extras.map(function (k) { return b.extras.list[k][0].es; }), unit: unit(), qty: cur.qty, note: cur.note, detail: parts.join(' · ') });
    ADDON.forEach(function (g) {
      var ab = addonBlock(g); if (!ab || (storeOpen() && !open(ab))) return;
      cur.sel[g.id].forEach(function (k) {
        var p = ab.items[k], k2 = [bk(ab), p.name, 'con', it.name, curVar()].join('|'), f2 = S.cart.filter(function (l) { return l.key === k2; })[0];
        if (f2) f2.qty += cur.qty; else S.cart.push({ key: k2, item: bk(ab) + '|' + (p.code || p.name), name: p.name, variant: '', extras: [], unit: cents(p.price), qty: cur.qty, note: '', detail: t('with_') + ' ' + it.name });
      });
    });
    save(); hide(); paintBar();
    if (quiet !== true) offerPair(b, it);
  }

  /* ── Para acompañar: al añadir comida se ofrece café, bebida o bakery que le pega (y se deja fuera lo que no le pega) ──
     Cada plato tiene su lista según la hora: por la mañana café y zumo; a mediodía bebidas frescas y, para terminar, café solo o infusión.
     Lo que no aparece en la lista es porque no pega: café con leche o mocca con platos salados de comida, zumos o smoothies con el açaí
     (ya lleva fruta), bakery con tostadas o açaí (ya son pan o dulce). Se ofrece SIEMPRE que se añade un plato (venta cruzada): «No, gracias» solo cierra esa sugerencia. */
  var WHY = {
    'flat white': { es: 'Con leche, suave: le pega a lo salado', en: 'Milky and smooth: great with savoury' },
    'cortado': { es: 'Un café corto con un toque de leche', en: 'A short coffee with a touch of milk' },
    'latte': { es: 'Cremoso, para acompañar el desayuno', en: 'Creamy, a classic with breakfast' },
    'americano': { es: 'Ligero, no pelea con el sabor', en: 'Light, it does not compete with the flavour' },
    'espresso': { es: 'Para terminar', en: 'To finish' },
    'matcha': { es: 'Ligero y vegetal', en: 'Light and green' },
    'matcha latte': { es: 'Suave y con leche', en: 'Smooth and creamy' },
    'iced matcha latte': { es: 'Fresco, para la comida', en: 'Cool, perfect with lunch' },
    'té verde': { es: 'Limpia el paladar', en: 'Cleanses the palate' },
    'rooibos': { es: 'Dulce y sin cafeína', en: 'Naturally sweet, caffeine-free' },
    'digestivo': { es: 'Para terminar, ayuda a la digestión', en: 'To finish, helps digestion' },
    'vitality': { es: 'Zumo fresco y equilibrado', en: 'Fresh, balanced juice' },
    'depure': { es: 'Fresco y depurativo', en: 'Fresh and cleansing' },
    'immunity': { es: 'Cítrico y fresco, para compartir mesa', en: 'Citrusy and fresh' },
    'anti-inflammatory': { es: 'Fresco, va con platos con fuerza', en: 'Fresh, stands up to bold flavours' },
    'probiotic': { es: 'Fresco y ligero', en: 'Fresh and light' }
  };
  var CAFE = 'Cafés|', TEA = 'Matcha & Tés|', JUICE = 'Zumos naturales|';
  var PAIR = {
    'Tostadas': { bf: [CAFE + 'Flat white', CAFE + 'Cortado', JUICE + 'Vitality', TEA + 'Matcha latte'] },
    'Açaí & Yogur': { bf: [CAFE + 'Americano', TEA + 'Matcha', TEA + 'Té verde', TEA + 'Rooibos'], lunch: [CAFE + 'Americano', TEA + 'Matcha', TEA + 'Té verde', TEA + 'Rooibos'] },
    'Sándwiches': { bf: [CAFE + 'Latte', CAFE + 'Cortado', CAFE + 'Americano', JUICE + 'Vitality'], lunch: [JUICE + 'Vitality', TEA + 'Iced matcha latte', TEA + 'Té verde', CAFE + 'Espresso'], sweet: true },
    'Starters': { lunch: [JUICE + 'Immunity', TEA + 'Iced matcha latte', TEA + 'Té verde'] },
    'Pokes': { lunch: [JUICE + 'Depure', JUICE + 'Probiotic', TEA + 'Té verde', CAFE + 'Espresso'], sweet: true },
    'Platos ROCE': { lunch: [JUICE + 'Anti-inflammatory', TEA + 'Té verde', CAFE + 'Espresso', TEA + 'Digestivo'], sweet: true }
  };
  /* Bebidas con leche por defecto (la carta no lleva sus alérgenos): se tratan como «leche» al sugerir, para no ofrecerlas a quien es alérgico. */
  var MILKY = ['Flat white', 'Cortado', 'Latte', 'Mocca latte', 'Matcha latte', 'Iced matcha latte'];
  function pairAl(it) { return (it.al || []).concat(MILKY.indexOf(it.name) !== -1 && (it.al || []).indexOf(7) === -1 ? [7] : []); }
  function findItem(key) {
    var a = key.split('|'), f = null;
    D.sections.forEach(function (sec) { (sec.groups || []).forEach(function (g) { g.blocks.forEach(function (blk) { if (bk(blk) === a[0]) blk.items.forEach(function (x) { if ((x.code || x.name) === a[1] || x.name === a[1]) f = { b: blk, it: x }; }); }); }); });
    return f;
  }
  function bakeryPick() {
    var f = null; D.sections.forEach(function (sec) { if (sec.id !== 'bakery') return; (sec.groups || []).forEach(function (g) { g.blocks.forEach(function (blk) { blk.items.forEach(function (x) { if (!f && !soldOut[itemKey(blk, x)]) f = { b: blk, it: x, bakery: true }; }); }); }); });
    return f;
  }
  var pairList = [], pairFood = '', pairTop = [], pairMode = 'top';
  function offerPair(b, it) {
    var rule = PAIR[bk(b)]; if (!rule) return;
    var list = rule[nowHM() < '12:00' ? 'bf' : 'lunch'] || rule.lunch;   // Pokes y Platos ROCE solo tienen una lista, y ahora se piden desde las 9:00
    if (!list) return;
    var out = [];
    list.forEach(function (k) {
      var f = findItem(k); if (!f || soldOut[itemKey(f.b, f.it)] || allergenHits(pairAl(f.it)).length) return;
      var w = WHY[f.it.name.toLowerCase()] || null;
      out.push({ b: f.b, it: f.it, why: w, done: false });
    });
    var bp = rule.sweet && nowHM() >= '12:00' ? bakeryPick() : null;
    out = out.slice(0, bp ? 3 : 4);
    if (bp) out.push({ b: bp.b, it: bp.it, why: { es: 'Algo dulce para acabar', en: 'Something sweet to finish' }, done: false });
    if (!out.length) return;
    pairList = out; pairTop = out; pairMode = 'top'; pairFood = it.name; view = 'pair'; paintPair();
  }
  function paintPair() {
    if (pairMode === 'all') { paintPairAll(); return; }
    var h = '<h2>' + esc(t('pair_h')) + '</h2><div class="cv-sheet-body"><p>' + esc(t('pair_p')) + ' ' + esc(pairFood) + '.</p><div class="ap-pair">';
    pairList.forEach(function (x, i) {
      var desc = x.it.es ? tx({ es: x.it.es, en: x.it.en }) : '', als = (x.it.al || []).length ? (t('pair_al') + ': ' + allergenNames(x.it.al)) : '';
      h += '<div class="ap-pair-row' + (x.done ? ' is-done' : '') + '">' +
        '<div class="ap-pair-t"><b>' + esc(x.it.name) + '</b>' + (x.why ? '<em>' + esc(tx(x.why)) + '</em>' : '') +
        (desc || als ? '<details class="ap-pair-det" data-pairdet="' + i + '"' + (x.open ? ' open' : '') + '><summary>' + esc(t('pair_ing')) + '</summary>' + (desc ? '<p>' + esc(desc) + '</p>' : '') + (als ? '<p class="ap-pair-al">' + esc(als) + '</p>' : '') + '</details>' : '') +
        '</div><button type="button" class="ap-pair-add" data-pair="' + i + '" aria-pressed="' + (x.done ? 'true' : 'false') + '" aria-label="' + esc((x.done ? t('rm') : t('add')) + ' ' + x.it.name) + '"><span class="ap-pair-p">' + (x.done ? '✓' : money(cents(x.it.price)) + ' <i>+</i>') + '</span>' + (x.done ? '<small class="ap-pair-rm">' + esc(t('rm')) + '</small>' : '') + '</button></div>';
    });
    var cs = D.sections.filter(function (z) { return z.id === 'coffee'; })[0];
    h += '</div>' + (cs ? '<button type="button" class="ap-pair-all" data-pairsheet="coffee">' + esc(t('pair_all')) + ' ' + esc(tx(cs.title)) + (L() === 'en' ? ' menu' : '') + ' →</button>' : '') + '</div><div class="cv-sheet-actions"><button type="button" class="cv-solid" data-close>' + esc(pairList.some(function (x) { return x.done; }) ? t('pair_go') : t('pair_none')) + '</button></div>';
    show(h);
  }
  /* «Ver toda la carta de Café y Matcha»: lista completa dentro de la misma hoja, agrupada, con precio y un toque para añadir/quitar, sin salir del pedido */
  function drinkEmoji(n) { var x = String(n).toLowerCase(); if (/iced/.test(x)) return '🧊'; if (/matcha/.test(x)) return '🍵'; if (/\bt[eé]\b|rooibos|digestivo|infusi/.test(x)) return '🫖'; if (/chocolate|cacao/.test(x)) return '🍫'; return '☕'; }
  function inCart(b, it) { var key = [bk(b), it.name, -1, '', '', '', ''].join('|'); return S.cart.some(function (l) { return l.key === key; }); }
  function showPairAll() {
    var cs = D.sections.filter(function (z) { return z.id === 'coffee'; })[0]; if (!cs) return;
    var list = [];
    (cs.groups || []).forEach(function (g) { g.blocks.forEach(function (blk) { blk.items.forEach(function (it) {
      if (typeof it.price !== 'number' || it.variants || it.pick || it.req || it.alt || soldOut[itemKey(blk, it)]) return;
      list.push({ b: blk, it: it, why: WHY[it.name.toLowerCase()] || null, done: inCart(blk, it) });
    }); }); });
    pairTop = pairList; pairMode = 'all'; pairList = list; paintPairAll();
  }
  function paintPairAll() {
    var cs = D.sections.filter(function (z) { return z.id === 'coffee'; })[0], en = L() === 'en', groups = [], by = {};
    pairList.forEach(function (x, i) { var g = tx(x.b.title); if (!by[g]) { by[g] = []; groups.push(g); } by[g].push({ x: x, i: i }); });
    var h = '<h2>' + esc(tx(cs.title)) + '</h2><div class="cv-sheet-body"><p>' + esc(t('pair_p')) + ' ' + esc(pairFood) + '.</p>';
    groups.forEach(function (g) {
      h += '<section class="ap-pall-g"><h3>' + esc(g) + '</h3>' + by[g].map(function (o) {
        var x = o.x, note = x.why ? tx(x.why) : (x.it.es ? tx({ es: x.it.es, en: x.it.en }) : '');
        return '<button type="button" class="ap-pall-r' + (x.done ? ' is-done' : '') + '" data-pair="' + o.i + '" aria-pressed="' + (!!x.done) + '"><span class="ap-pall-e" aria-hidden="true">' + drinkEmoji(x.it.name) + '</span><span class="ap-pall-t"><b>' + esc(x.it.name) + '</b>' + (note ? '<em>' + esc(note) + '</em>' : '') + '</span><span class="ap-pall-p">' + money(cents(x.it.price)) + '</span><i class="ap-pall-a" aria-hidden="true">' + (x.done ? '✓' : '+') + '</i></button>';
      }).join('') + '</section>';
    });
    h += '</div><div class="cv-sheet-actions"><button type="button" class="cv-ghost" data-pairsheet="top">' + (en ? '← Back' : '← Volver') + '</button><button type="button" class="cv-solid" data-close>' + esc(pairList.some(function (x) { return x.done; }) ? t('pair_go') : t('pair_none')) + '</button></div>';
    var sc = (dlg.querySelector('.cv-sheet-body') || {}).scrollTop || 0; show(h); var bd = dlg.querySelector('.cv-sheet-body'); if (bd) bd.scrollTop = sc;
  }
  dlg.addEventListener('toggle', function (e) { var d = e.target; if (d && d.dataset && d.dataset.pairdet !== undefined && pairList[+d.dataset.pairdet]) pairList[+d.dataset.pairdet].open = d.open; }, true);
  function removePair(x) {
    var key = [bk(x.b), x.it.name, -1, '', '', '', ''].join('|'), k = -1;
    S.cart.forEach(function (l, n) { if (l.key === key) k = n; });
    if (k !== -1) { S.cart[k].qty -= 1; if (S.cart[k].qty < 1) S.cart.splice(k, 1); }
    x.done = false; save(); paintBar(); paintPair();
  }
  function addPair(i) {
    var x = pairList[i]; if (!x) return;
    if (x.done) { removePair(x); return; }      // tocar un acompañante ya añadido lo quita
    var ph = allergenHits(pairAl(x.it)); if (ph.length && !addPair.ok) { warnAllergens(x.it.name, ph, function () { paintPair(); }, function () { addPair.ok = true; addPair(i); addPair.ok = false; }); return; }
    var key = [bk(x.b), x.it.name, -1, '', '', '', ''].join('|'), f = S.cart.filter(function (l) { return l.key === key; })[0];
    if (f) f.qty += 1; else S.cart.push({ key: key, item: bk(x.b) + '|' + (x.it.code || x.it.name), name: x.it.name, variant: '', extras: [], unit: cents(x.it.price), qty: 1, note: '', parent: pairFood, detail: t('with_') + ' ' + pairFood });
    x.done = true; save(); paintBar(); paintPair();
  }

  /* ── Aviso de alérgenos: si el plato (o algo que se le añade) contiene un alérgeno que el cliente tiene marcado en su perfil o en los
     filtros de la carta, se avisa antes de añadirlo y hay que confirmarlo. No sustituye al aviso al equipo. ── */
  function userAllergies() {
    var a = (window.ROCE_ACCT && window.ROCE_ACCT.allergies ? window.ROCE_ACCT.allergies() : []).slice();
    try { var f = window.CARTA_API && window.CARTA_API.F(); ((f && f.al) || []).forEach(function (n) { if (a.indexOf(n) === -1) a.push(n); }); } catch (e) {}
    return a;
  }
  function allergenHits(als) { var u = userAllergies(); return (als || []).filter(function (n) { return u.indexOf(n) !== -1; }); }
  function allergenNames(ns) { return ns.map(function (n) { var a = D.allergens.filter(function (x) { return x.n === n; })[0]; return a ? tx(a) : String(n); }).join(', '); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function itemAllergenHits() {
    var it = cur.it, als = (cur.variant >= 0 && it.variants && it.variants[cur.variant] && it.variants[cur.variant].al) ? it.variants[cur.variant].al : (it.al || []);
    if (it.pick && cur.mix) { als = []; it.variants.forEach(function (v, k) { if (cur.mix[k]) als = als.concat(v.al || []); }); }
    var hits = allergenHits(als).concat(allergenHits(addedAl()));
    ADDON.forEach(function (g) { var ab = addonBlock(g); if (!ab || (storeOpen() && !open(ab))) return; (cur.sel[g.id] || []).forEach(function (k) { hits = hits.concat(allergenHits(ab.items[k].al)); }); });
    return uniq(hits).sort(function (a, b) { return a - b; });
  }
  var warnBack = null, warnGo = null;
  function warnAllergens(dish, hits, back, go) {
    warnBack = back; warnGo = go; view = 'warn';
    show('<h2>⚠ ' + esc(t('warn_h')) + '</h2><div class="cv-sheet-body"><div class="ap-warn"><p><b>' + esc(dish) + '</b> ' + esc(t('warn_contains')) + ' <b>' + esc(allergenNames(hits)) + '</b>. ' + esc(t('warn_p')) + '</p><p>' + esc(t('warn_team')) + '</p></div></div>' +
      '<div class="cv-sheet-actions"><button type="button" class="cv-ghost" data-warnback>' + esc(t('warn_back')) + '</button><button type="button" class="cv-solid" data-warnok>' + esc(t('warn_ok')) + '</button></div>');
  }

  /* Pedido */
  function totals() { var n = 0, c = 0; S.cart.forEach(function (l) { n += l.qty; c += l.qty * l.unit; }); return { n: n, c: c }; }
  var lastN = 0;
  function paintBar() { var s = totals(); if (s.n > lastN) { var cb = $('apCartBar'); cb.classList.remove('is-bump'); void cb.offsetWidth; cb.classList.add('is-bump'); } lastN = s.n; $('apCartBar').hidden = !s.n; document.body.classList.toggle('ap-has-cart', !!s.n); $('apCartQty').textContent = s.n; $('apCartLbl').textContent = t('view'); $('apCartTot').textContent = money(s.c); }
  /* Pago en mesa: solo para pedidos a mesa y hasta 150 € (la base de datos lo vuelve a comprobar). */
  function canTable(c) { return S.mode === 'mesa' && !!S.mesa && c > 0 && c <= 15000; }

  /* Orden del pedido: cada plato seguido de sus complementos (que salen pequeños, debajo). Los carritos antiguos se reconocen por el «Con …» del detalle. */
  function parentOf(l) {
    if (l.parent) return l.parent;
    var m = /^(Con|With) (.+)$/.exec(l.detail || ''); return m ? m[2] : '';
  }
  function cartOrder() {
    var out = [], shown = {}, mains = S.cart.map(function (l, i) { return { l: l, i: i, p: parentOf(l) }; });
    mains.forEach(function (m) {
      if (m.p && mains.some(function (x) { return !x.p && x.l.name === m.p; })) return;      // se pinta bajo su plato
      out.push({ l: m.l, i: m.i, sub: false });
      if (!m.p) mains.forEach(function (c) { if (c.p === m.l.name && !shown[c.i]) { shown[c.i] = 1; out.push({ l: c.l, i: c.i, sub: true }); } });
    });
    return out;
  }
  /* ── Pedido en tres pasos: 1 tu pedido (ticket) → 2 cuándo (o cómo pagas, en mesa) → 3 repaso y pago ── */
  var CK = {
    es: { step: 'Paso {n} de 3', back: 'Volver', next: 'Continuar', total: 'TOTAL', pay_table: 'en la mesa', close: 'Cerrar', cart_h: 'Tu pedido', when_h: '¿Cuándo lo recoges?', how_h: '¿Cómo pagas?', ok_h: '¿Todo bien?', more: 'Seguir pidiendo', see: 'Ver la carta', none_btn: 'Ahora no se puede pedir',
      t_pick: 'PARA RECOGER', t_table: 'MESA', r_when: 'Recogida', r_pay: 'Pago', r_party: 'Personas', pay_card: 'tarjeta', 
      today: 'Hoy', tomorrow: 'Mañana', asap: 'Lo antes posible', lim: 'Lo que llevas se recoge hasta las {h}.', gone: 'Ya no quedan horas para lo que llevas. Quita la comida de brunch o prueba mañana.',
      next_h: 'Ya hemos cerrado por hoy', off_h: 'Hoy estamos cerrados', next_p: 'Elige tu hora para mañana, {d}.', early_h: 'Abrimos a las 9:00', early_p: 'Elige tu hora para hoy.', pay: 'Pagar {m}', send: 'Enviar a cocina',
      go: 'Te llevamos al pago en', go_t: 'Lo enviamos a cocina en', secs: 's', now: 'Pagar ya', now_t: 'Enviar ya', cancel: 'Cancelar',
      pn_tm_h: 'Pide para mañana', pn_td_h: 'Pide ya para hoy', pn_can_p: 'Elige lo que quieras y a qué hora lo recoges.', pn_none_h: 'Ahora no se puede pedir', pn_none_p: 'Mientras, echa un ojo a la carta.',
      short_tm: 'Puedes pedir para recoger mañana.', short_td: 'Puedes pedir para recoger hoy desde las 9:30.', short_none: 'Ahora no se puede pedir.' },
    en: { step: 'Step {n} of 3', back: 'Back', next: 'Continue', total: 'TOTAL', pay_table: 'at the table', close: 'Close', cart_h: 'Your order', when_h: 'When will you collect it?', how_h: 'How will you pay?', ok_h: 'All good?', more: 'Keep ordering', see: 'See the menu', none_btn: 'Ordering is closed',
      t_pick: 'PICKUP', t_table: 'TABLE', r_when: 'Pickup', r_pay: 'Payment', r_party: 'People', pay_card: 'card', 
      today: 'Today', tomorrow: 'Tomorrow', asap: 'As soon as possible', lim: 'What you have can be collected until {h}.', gone: 'There are no times left for your order. Remove the brunch food or try tomorrow.',
      next_h: 'We have closed for today', off_h: 'We are closed today', next_p: 'Choose your time for tomorrow, {d}.', early_h: 'We open at 9:00', early_p: 'Choose your time for today.', pay: 'Pay {m}', send: 'Send to the kitchen',
      go: 'Taking you to payment in', go_t: 'Sending to the kitchen in', secs: 's', now: 'Pay now', now_t: 'Send now', cancel: 'Cancel',
      pn_tm_h: 'Order for tomorrow', pn_td_h: 'Order now for today', pn_can_p: 'Pick what you like and when you will collect it.', pn_none_h: 'Ordering is closed', pn_none_p: 'Have a look at the menu in the meantime.',
      short_tm: 'You can order for pickup tomorrow.', short_td: 'You can order for pickup today from 9:30.', short_none: 'Ordering is closed right now.' }
  };
  function ck(k) { return CK[L()][k]; }
  /* Lo que lleva el pedido marca entre qué horas se puede recoger (la comida de brunch, hasta las 12:30). */
  function cartWindow() {
    var w = { from: 0, to: 1200 };
    S.cart.forEach(function (l) { var r = RULES[String(l.item || '').split('|')[0]]; if (!r) return; if (r.to) w.to = Math.min(w.to, toMin(r.to)); if (r.from) w.from = Math.max(w.from, toMin(r.from)); });
    return w;
  }
  function pickupOptions() {
    var p = plan(), w = cartWindow(), now = toMin(nowHM()), asap = p.asap, slots = p.slots.filter(function (m) { return m >= w.from && m <= w.to; });
    if (storeOpen() && (now < w.from || (w.to < 1200 && now >= w.to))) { asap = false; slots = []; }   // lleva algo que ya no se sirve
    return { day: p.day, next: p.next, asap: asap, slots: slots, limit: w.to };
  }
  /* S.pickup: '' = lo antes posible · 'AAAA-MM-DD HH:MM' = hora elegida · null = sin elegir */
  function slotValue(day, m) { return day + ' ' + toHM(m); }
  function pickOk(o) { return S.pickup === '' ? o.asap : o.slots.some(function (m) { return slotValue(o.day, m) === S.pickup; }); }
  function checkPick() { var o = pickupOptions(); if (typeof S.pickup !== 'string' || !pickOk(o)) { S.pickup = o.asap ? '' : null; save(); } return o; }
  function dayName(day) { return new Intl.DateTimeFormat(L() === 'en' ? 'en-GB' : 'es-ES', { weekday: 'long', day: 'numeric' }).format(new Date(day + 'T12:00:00Z')).replace(',', ''); }
  function pickupText() {
    if (!S.pickup) return ck('asap').toLowerCase();
    var day = S.pickup.slice(0, 10);
    return (day === madridDate(0) ? ck('today') : ck('tomorrow')).toLowerCase() + ' ' + S.pickup.slice(11);
  }

  function ckHead(n, back, title) {
    return '<div class="ck-bar" aria-hidden="true"><i class="is-on"></i><i' + (n > 1 ? ' class="is-on"' : '') + '></i><i' + (n > 2 ? ' class="is-on"' : '') + '></i></div>' +
      '<div class="ck-nav">' + (back ? '<button type="button" class="ck-ic" data-back="' + back + '" aria-label="' + ck('back') + '">' + ckIco('<path d="M15 5l-7 7 7 7"/>') + '</button>' : '<span></span>') +
      '<span class="ck-step">' + ck('step').replace('{n}', n) + '</span><button type="button" class="ck-ic" data-close aria-label="' + ck('close') + '">' + ckIco('<path d="M6 6l12 12M18 6L6 18"/>') + '</button></div>' +
      '<h2 class="ck-h">' + title + '</h2>';
  }
  function ckIco(d) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  function ckSheet(body, actions) { show('<div class="ck"><div class="cv-sheet-body">' + body + '</div><div class="cv-sheet-actions ck-act">' + actions + '</div></div>'); }
  function ckBtn(attr, label, off) { return '<button type="button" class="ck-btn" ' + attr + (off ? ' disabled' : '') + '>' + label + '</button>'; }
  /* El ticket: en el paso 1 se pueden cambiar las cantidades; en el 3 es el resumen. */
  function ticket(edit, rows) {
    var s = totals();
    var lines = cartOrder().map(function (o) {
      var l = o.l, i = o.i, par = parentOf(l), extra = o.sub ? '' : (par ? t('with_') + ' ' + par : l.detail || '');
      return '<li' + (o.sub ? ' class="is-sub"' : '') + '><div class="ck-l"><span class="ck-ln">' + (edit ? '' : l.qty + ' ') + (o.sub ? '+ ' : '') + esc(l.name) + (extra ? '<em>' + esc(extra) + '</em>' : '') + (l.note ? '<em>“' + esc(l.note) + '”</em>' : '') + '</span><span class="ck-lp">' + money(l.unit * l.qty) + '</span></div>' +
        (edit ? '<div class="ck-q"><button type="button" data-cq="' + i + ':-1" aria-label="-">−</button><b>' + l.qty + '</b><button type="button" data-cq="' + i + ':1" aria-label="+">+</button></div>' : '') + '</li>';
    }).join('');
    return '<div class="ck-ticket"><p class="ck-t-h">ROCE · ' + (S.mode === 'mesa' ? ck('t_table') + ' ' + esc(mesaLabel()) : ck('t_pick')) + '</p><ul>' + lines + '</ul>' +
      '<p class="ck-t-total"><span>' + ck('total') + '</span><span>' + money(s.c) + '</span></p>' +
      (rows ? rows.map(function (r) { return '<p class="ck-t-row"><span>' + r[0] + '</span><span>' + esc(String(r[1])) + '</span></p>'; }).join('') : '') + '</div>';
  }
  function openCart() {
    view = 'cart';
    if (!S.cart.length) { ckSheet(ckHead(1, '', ck('cart_h')) + '<p class="ck-empty">' + t('empty') + '</p>', ckBtn('data-close', ck('see'))); return; }
    var can = canOrder();
    ckSheet(ckHead(1, '', ck('cart_h')) + ticket(true) + whereRow('<button type="button" class="ap-c-change" data-changemode>' + esc(t('wl_change')) + '</button>'),
      ckBtn('data-next', can ? ck('next') + ' · ' + money(totals().c) : ck('none_btn'), !can) + '<button type="button" class="ck-link" data-close>' + ck('more') + '</button>');
  }
  /* Dónde se recibe el pedido: icono, dos líneas y «Cambiar». */
  function whereRow(right) {
    var mesa = S.mode === 'mesa';
    var ic = mesa ? '<path d="M3 9h18M6 9l-1.5 11M18 9l1.5 11M12 9v11"/>' : '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>';
    return '<div class="ap-where"><i class="ap-where-ic">' + ckIco(ic) + '</i><span class="ap-where-t"><b>' + (mesa ? t('where') + ' ' + esc(mesaLabel()) : t('w_pick')) + '</b><small>' + t(mesa ? 'w_table_s' : 'w_pick_s') + '</small></span>' + right + '</div>';
  }
  function payChoice() { var tbl = canTable(totals().c); if (!tbl && S.pm === 'table') S.pm = 'card'; return tbl && S.pm === 'table'; }
  /* Paso 2: para recoger, la hora (franjas de media hora); en mesa, cuántos sois y cómo pagáis. */
  function openStep2() {
    if (!S.cart.length) { openCart(); return; }
    if (!canOrder()) { openCart(); return; }
    view = 'step2';
    if (S.mode === 'mesa') {
      var tbl = canTable(totals().c), useT = payChoice();
      var ic1 = ckIco('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/>'), ic2 = ckIco('<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>');
      var opt = function (v, on, ic, b, sm) { return '<button type="button" role="radio" aria-checked="' + on + '" class="ck-opt' + (on ? ' is-on' : '') + '" data-pm="' + v + '">' + ic + '<span><b>' + b + '</b><small>' + sm + '</small></span></button>'; };
      ckSheet(ckHead(2, '1', ck('how_h')) + '<div class="ck-opts" role="radiogroup">' + opt('card', !useT, ic1, t('pm_card'), t('pm_card_s')) + (tbl ? opt('table', useT, ic2, t('pm_table'), t('pm_table_s')) : '') + '</div>' +
        (!tbl ? '<p class="ck-note">' + t('pm_big') + '</p>' : '') +
        '<div class="ck-party"><span>' + t('party') + '</span><div><button type="button" data-party="-1" aria-label="-">−</button><b>' + S.party + '</b><button type="button" data-party="1" aria-label="+">+</button></div></div>',
        ckBtn('data-next2', ck('next')));
      return;
    }
    var o = checkPick();
    var chip = function (v, label, wide) { return '<button type="button" class="ck-chip' + (wide ? ' is-wide' : '') + (S.pickup === v ? ' is-on' : '') + '" data-slot="' + v + '" aria-pressed="' + (S.pickup === v) + '">' + label + '</button>'; };
    var info = o.next && o.slots.length ? [ck(toMin(nowHM()) < 1170 ? 'off_h' : 'next_h'), ck('next_p').replace('{d}', dayName(o.day))] : !o.next && !o.asap && !storeOpen() && o.slots.length ? [ck('early_h'), ck('early_p')] : null;
    ckSheet(ckHead(2, '1', ck('when_h')) + (info ? '<div class="ck-info"><b>' + info[0] + '</b><span>' + info[1] + '</span></div>' : '') +
      (o.asap || o.slots.length ? '<div class="ck-grid">' + (o.asap ? chip('', ck('asap'), true) : '') + o.slots.map(function (m) { return chip(slotValue(o.day, m), toHM(m)); }).join('') + '</div>' +
        (o.limit < 1200 ? '<p class="ck-note">' + ck('lim').replace('{h}', toHM(o.limit)) + '</p>' : '') : '<p class="ck-note">' + ck('gone') + '</p>'),
      ckBtn('data-next2', ck('next'), S.pickup === null));
  }
  function summaryRows(useT) {
    return S.mode === 'mesa' ? [[ck('r_party'), S.party], [ck('r_pay'), ck(useT ? 'pay_table' : 'pay_card')]] : [[ck('r_when'), pickupText()], [ck('r_pay'), ck('pay_card')]];
  }
  /* Paso 3: el ticket completo y pagar. */
  function openStep3() {
    if (!S.cart.length) { openCart(); return; }
    if (!canOrder() || (S.mode !== 'mesa' && !pickOk(pickupOptions()))) { openStep2(); return; }
    view = 'step3'; var useT = S.mode === 'mesa' && payChoice();
    ckSheet(ckHead(3, '2', ck('ok_h')) + ticket(false, summaryRows(useT)) + '<p class="ck-terms">' + t('pay_terms') + ' <a href="https://roce.es/terminos.html" target="_blank" rel="noopener">' + t('pay_terms_a') + '</a>.</p>',
      ckBtn('data-pay', useT ? ck('send') : ck('pay').replace('{m}', money(totals().c))));
  }

  /* Antes de enviar: 10 segundos para cancelar si alguien se ha equivocado. Cerrar la hoja también cancela. */
  var cfT = 0, cfGo = null;
  function cfClear() { clearInterval(cfT); cfT = 0; cfGo = null; }
  /* El aviso «close» llega con retraso: tras identificarse, la hoja se cierra y se vuelve a abrir al momento con la cuenta atrás.
     Solo se cancela si de verdad sigue cerrada; si no, «Pagar ya» se quedaba sin hacer nada. */
  dlg.addEventListener('close', function () { if (!dlg.open) cfClear(); });
  function confirmBar(go, isT) {
    cfClear(); if (paying || !S.cart.length) return;
    var SEC = 10, t0 = Date.now(); view = 'confirm'; cfGo = go;
    ckSheet(ckHead(3, '', ck('ok_h')) + '<div class="ck-print">' + ticket(false, summaryRows(isT)) + '</div>',
      '<div class="ap-cf-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + SEC + '" aria-valuenow="' + SEC + '"><i style="animation-duration:' + SEC + 's"></i></div>' +
      '<p class="ck-count">' + ck(isT ? 'go_t' : 'go') + ' <b id="apCfN">' + SEC + '</b> ' + ck('secs') + '</p>' +
      '<div class="ck-two"><button type="button" class="ck-btn is-light" data-cfno>' + ck('cancel') + '</button><button type="button" class="ck-btn" data-cfok>' + ck(isT ? 'now_t' : 'now') + '</button></div>');
    cfT = setInterval(function () {
      var left = Math.max(0, SEC - Math.floor((Date.now() - t0) / 1000)), n = document.getElementById('apCfN'); if (n) n.textContent = left;
      var bar = document.querySelector('.ap-cf-bar'); if (bar) bar.setAttribute('aria-valuenow', left);
      if (Date.now() - t0 >= SEC * 1000) { var g = cfGo; cfClear(); if (g && view === 'confirm') g(); }
    }, 250);
  }

  /* Eventos */
  var toastT = null;
  function toast(msg) {
    var d = document.getElementById('apToast'); if (!d) { d = document.createElement('div'); d.id = 'apToast'; d.className = 'ap-toast'; d.setAttribute('role', 'status'); document.body.appendChild(d); }
    d.textContent = msg; d.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(function () { d.classList.remove('is-on'); }, 2600);
  }
  $('cvSections').addEventListener('click', function (e) {
    var li = e.target.closest('.cv-item'); if (!li || li.hasAttribute('data-view')) return;
    /* Pulsar el «+» de un plato sin opciones obligatorias lo añade directo (con «Deshacer»); el resto de la fila abre el plato. */
    var r = li.getBoundingClientRect(), plus = e.clientX > r.right - 62 && e.clientY > r.bottom - 66;
    if (plus && !li.hasAttribute('data-off') && quickAdd(li)) return;
    /* Fuera de horario o agotado: se deja abrir para ver la foto y los ingredientes; el botón de añadir sale desactivado. */
    openItem(li);
  });
  $('apModeBtn').addEventListener('click', openMode);
  $('apCartOpen').addEventListener('click', openCart);
  dlg.addEventListener('click', function (e) {
    var el = e.target.closest('[data-changemode],[data-close],[data-okorders],[data-mode],[data-srv],[data-v],[data-mx],[data-x],[data-q],[data-cq],[data-addcart],[data-pay],[data-next],[data-next2],[data-slot],[data-back],[data-pm],[data-cfno],[data-cfok],[data-fold],[data-pr],[data-party],[data-scan],[data-pair],[data-pairsheet],[data-pairno],[data-warnback],[data-warnok]'); if (!el || el.disabled) return;
    if (el.hasAttribute('data-changemode')) openMode();
    else if (el.hasAttribute('data-close')) hide();
    else if (el.hasAttribute('data-okorders')) { hide(); if (window.ROCE_ACCT) window.ROCE_ACCT.open(); }
    else if (el.dataset.mode) { S.mode = el.dataset.mode; save(); paintMode(); openMode(); }
    else if (el.dataset.srv !== undefined && cur) { keepNote(); cur.srv = el.dataset.srv; cur.it = cur.srv === 'shot' && cur.base.alt ? cur.base.alt : cur.base; cur.variant = cur.it.variants && !cur.it.pick ? (cur.it.req ? -1 : 0) : -1; cur.extras = []; paintItem(); }
    else if (el.dataset.v !== undefined && cur) { keepNote(); cur.variant = +el.dataset.v; syncAddin(); paintItem(); }
    else if (el.dataset.mx !== undefined && cur) { keepNote(); var mm2 = el.dataset.mx.split(':'), k3 = +mm2[0], d3 = +mm2[1], n3 = cur.mix[k3] + d3; if (n3 >= 0 && mixSum() + d3 <= cur.it.pick) cur.mix[k3] = n3; paintItem(); }
    else if (el.dataset.x !== undefined && cur) { keepNote(); var k = +el.dataset.x, i = cur.extras.indexOf(k); if (i === -1) cur.extras.push(k); else cur.extras.splice(i, 1); paintItem(); }
    else if (el.dataset.q && cur) { keepNote(); cur.qty = Math.max(1, Math.min(20, cur.qty + (+el.dataset.q))); paintItem(); }
    else if (el.dataset.cq) { var a = el.dataset.cq.split(':'), l = S.cart[+a[0]]; l.qty += +a[1]; if (l.qty < 1) S.cart.splice(+a[0], 1); save(); paintBar(); openCart(); }
    else if (el.dataset.pair !== undefined) addPair(+el.dataset.pair);
    else if (el.hasAttribute('data-pairno')) { hide(); }
    else if (el.dataset.pairsheet === 'coffee') { showPairAll(); }
    else if (el.dataset.pairsheet === 'top') { pairMode = 'top'; pairList = pairTop; pairList.forEach(function (x) { x.done = inCart(x.b, x.it); }); paintPair(); }
    else if (el.dataset.pairsheet) { hide(); var nb = document.querySelector('#cvFootNav .cv-fn[data-sec="' + el.dataset.pairsheet + '"]'); if (nb) nb.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (el.hasAttribute('data-addcart') && cur) { keepNote(); var hh = itemAllergenHits(); if (hh.length) warnAllergens(cur.it.name, hh, function () { paintItem(); }, addToCart); else addToCart(); }
    else if (el.hasAttribute('data-warnback')) { var wb = warnBack; warnBack = warnGo = null; if (wb) wb(); else hide(); }
    else if (el.hasAttribute('data-warnok')) { var wg = warnGo; warnBack = warnGo = null; if (wg) wg(); }
    else if (el.hasAttribute('data-scan')) { openScan(); }
    else if (el.dataset.party) { S.party = Math.max(1, Math.min(20, S.party + (+el.dataset.party))); save(); openStep2(); }
    else if (el.hasAttribute('data-fold') && cur) { keepNote(); cur.openG[el.dataset.fold] = !cur.openG[el.dataset.fold]; paintItem(); }
    else if (el.dataset.pr !== undefined && cur) { keepNote(); var pp = el.dataset.pr.split(':'), arr = cur.sel[pp[0]], kp = +pp[1], ip = arr.indexOf(kp); if (ip === -1) arr.push(kp); else arr.splice(ip, 1); paintItem(); }
    else if (el.hasAttribute('data-next')) openStep2();
    else if (el.hasAttribute('data-next2')) openStep3();
    else if (el.dataset.slot !== undefined) { S.pickup = el.dataset.slot; save(); openStep2(); }
    else if (el.dataset.back !== undefined) { if (el.dataset.back === '2') openStep2(); else openCart(); }
    else if (el.dataset.pm) { S.pm = el.dataset.pm === 'table' ? 'table' : 'card'; save(); openStep2(); }
    else if (el.hasAttribute('data-pay')) { var useT = S.pm === 'table' && canTable(totals().c); if (window.ROCE_ACCT) window.ROCE_ACCT.require(function () { confirmBar(useT ? startTablePay : startCheckout, useT); }); }
    else if (el.hasAttribute('data-cfno')) { cfClear(); openStep3(); }
    else if (el.hasAttribute('data-cfok')) { var cg = cfGo; cfClear(); if (cg) cg(); }
  });


  /* ── Cobro: crear el pedido (la base de datos calcula el total) → firmar con Redsys → ir al banco ── */
  var paying = false;
  function showMsg(h, p, ghost) { view = 'msg'; show('<h2>' + h + '</h2><div class="cv-sheet-body"><p>' + p + '</p></div><div class="cv-sheet-actions"><button type="button" class="cv-solid" data-close>' + t('close') + '</button></div>'); }
  function errText(x) {
    var m = String((x && x.message) || '');
    if (/bad_pickup/.test(m)) return t('e_pickup');
    if (/store_closed/.test(m)) return t('closed_h') + '. ' + t('closed_p');
    if (/item_closed:(.*)/.test(m)) return RegExp.$1 + ' ' + t('e_closed').replace(/:$/, '.');
    if (/item_unavailable|bad_variant|bad_extra/.test(m)) return t('e_unav') + ' ' + m.split(':').slice(1).join(':');
    if (/bad_table/.test(m)) return t('e_table');
    if (/too_many_pending/.test(m)) return t('e_pend');
    if (/pay_table_off|table_only/.test(m)) return t('e_pt_off');
    if (/too_big/.test(m)) return t('e_pt_big');
    if (/too_many_table/.test(m)) return t('e_pt_many');
    if (x && x.status === undefined && /fetch|network|Failed/i.test(m)) return t('e_net');
    return t('e_gen');
  }
  function payApp(orderId) {
    return window.ROCE_ACCT.session().then(function (s) {
      if (!s) throw new Error('no_session');
      return fetch(B.url + '/functions/v1/redsys', { method: 'POST', headers: { apikey: B.anonKey, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'pay_app', order_id: orderId, lang: L() }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(j.error || 'pay_failed'); e.status = r.status; throw e; } return j; }); });
    });
  }
  function postToBank(p) {
    var f = document.createElement('form'); f.method = 'POST'; f.action = p.url; f.style.display = 'none';
    ['Ds_SignatureVersion', 'Ds_MerchantParameters', 'Ds_Signature'].forEach(function (k) { var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = p[k]; f.appendChild(i); });
    document.body.appendChild(f); f.submit();
  }
  /* Cobro abierto a todos (Redsys en modo REAL). PAY_LIVE = false lo vuelve a limitar al móvil de quien abre la app con ?pay=1
     (queda recordado); con ?pay=0 se apaga en ese móvil. */
  var PAY_LIVE = true;
  try { if (q.get('pay') === '1') localStorage.setItem('roce_app_testpay', '1'); if (q.get('pay') === '0') localStorage.removeItem('roce_app_testpay'); } catch (e) {}
  var PAY_TEST = false; try { PAY_TEST = localStorage.getItem('roce_app_testpay') === '1'; } catch (e) {}
  function startCheckout() {
    if (!PAY_LIVE && !PAY_TEST) { showMsg(t('your'), t('soon')); return; }
    if (paying || !S.cart.length) return;
    paying = true; view = 'msg'; show('<h2>' + t('paying') + '</h2><div class="cv-sheet-body"><p>&nbsp;</p></div>');
    var items = S.cart.map(function (l) { return { key: l.item, qty: l.qty, variant: l.variant || '', extras: l.extras || [], note: l.note || '' }; });
    window.ROCE_ACCT.rest('POST', '/rest/v1/rpc/app_create_order', { p_mode: S.mode, p_code: S.mode === 'mesa' ? S.mesa : '', p_notes: '', p_items: items, p_party: S.mode === 'mesa' ? S.party : null, p_pickup: S.mode === 'recoger' && S.pickup ? S.pickup : null })
      .then(function (r) {
        try { localStorage.setItem('roce_app_pending', JSON.stringify({ ref: r.ref, id: r.id, at: Date.now() })); } catch (e) {}
        return payApp(r.id);
      })
      .then(function (p) { postToBank(p); })
      .catch(function (x) {
        paying = false;
        if (/bad_pickup/.test(String(x && x.message))) { S.pickup = null; save(); loadShop().then(function () { openStep2(); toast(t('e_pickup')); }); return; }   // la hora ya no vale: a elegir otra
        showMsg(t('your'), (x && x.message === 'disabled') || (x && x.status === 503) ? t('e_dis') : errText(x));
      });
  }
  /* Pago en mesa: se crea el pedido y se marca «a cobrar en mesa»; entra en cocina sin pasar por el banco. */
  function startTablePay() {
    if (paying || !S.cart.length || !canTable(totals().c)) return;
    paying = true; view = 'msg'; show('<h2>' + t('paying_t') + '</h2><div class="cv-sheet-body"><p>&nbsp;</p></div>');
    var items = S.cart.map(function (l) { return { key: l.item, qty: l.qty, variant: l.variant || '', extras: l.extras || [], note: l.note || '' }; });
    window.ROCE_ACCT.rest('POST', '/rest/v1/rpc/app_create_order', { p_mode: S.mode, p_code: S.mesa, p_notes: '', p_items: items, p_party: S.party })
      .then(function (r) {
        return window.ROCE_ACCT.rest('POST', '/rest/v1/rpc/app_order_pay_at_table', { p_order: r.id }).then(function (x) { return { ref: (x && x.ref) || r.ref }; });
      })
      .then(function (r) { paying = false; handleReturn({ st: 'ok', ref: String(r.ref).replace(/[^A-Za-z0-9]/g, '').slice(0, 12) }); })
      .catch(function (x) { paying = false; showMsg(t('your'), errText(x)); });
  }
  /* Vuelta del banco: ?pago=ok|ko&ref=… (o, en pago en mesa, llamada directa) */
  function pickupWhen(iso) {
    var d = new Date(iso), day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(d), h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d);
    return (day === madridDate(0) ? '' : esc(dayName(day)) + ' · ') + h;
  }
  function handleReturn(rr) {
    var ret = rr; if (!ret) return;
    if (ret.st !== 'ok') { showMsg(t('ko_h'), t('ko_p')); return; }
    S.cart = []; S.pickup = null; save(); paintBar();
    var tries = 0, shown = false;
    function paint(o) {
      var paid = o && (o.payment_status === 'paid' || o.payment_status === 'table'), isT = !!(o && o.payment_status === 'table');
      view = 'msg';
      if (!paid) {
        show('<h2>' + t('ok_h') + '</h2><div class="cv-sheet-body"><p><b>' + t('ok_ref') + ' ' + esc(ret.ref) + '</b></p><p>' + t('ok_wait') + '</p></div><div class="cv-sheet-actions"><button type="button" class="cv-solid" data-close>' + t('close') + '</button></div>');
        shown = true; return;
      }
      var mesa = o.mode === 'mesa', first = String(o.name || '').trim().split(/\s+/)[0];
      var hm = o.paid_at ? new Intl.DateTimeFormat(L() === 'en' ? 'en-GB' : 'es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(o.paid_at)) : '';
      var rows = (o.app_order_items || []).map(function (l) {
        var ex = Array.isArray(l.extras) && l.extras.length ? l.extras.join(', ') : '';
        return '<li><span class="ap-ok-q">' + l.qty + '×</span><span class="ap-ok-n">' + esc(l.name) + (l.variant ? ' <i>(' + esc(l.variant) + ')</i>' : '') + (ex ? '<em>+ ' + esc(ex) + '</em>' : '') + (l.note ? '<em>' + esc(l.note) + '</em>' : '') + '</span><span class="ap-ok-p">' + money(l.unit_cents * l.qty) + '</span></li>';
      }).join('');
      var wa = 'https://wa.me/34614073163?text=' + encodeURIComponent((L() === 'en' ? 'Hi, I need help with my order ' : 'Hola, necesito ayuda con mi pedido ') + ret.ref);
      show('<h2 class="ap-ok-h">' + t(isT ? 'ok_h_t' : 'ok_h') + '</h2><div class="cv-sheet-body">' +
        '<div class="ap-ok-top"><span class="ap-ok-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' +
        '<p>' + t('ok_thanks') + (first ? ', ' + esc(first) : '') + '. ' + t(isT ? 'ok_p_t' : 'ok_p') + '</p></div>' +
        '<ol class="ap-ok-steps"><li class="is-done"><i></i><span>' + t(isT ? 'ok_s_sent' : 'ok_s_paid') + '</span></li><li class="is-now"><i></i><span>' + t('ok_s_kitchen') + '</span></li><li><i></i><span>' + (isT ? t('ok_s_table_pay') : mesa ? t('ok_s_table') : t('ok_s_pick')) + '</span></li></ol>' +
        '<div class="ap-ok-card"><div class="ap-ok-meta"><div><small>' + t('ok_ref') + '</small><b>' + esc(ret.ref) + '</b></div><div><small>' + (mesa ? t('where') : t('recoger')) + '</small><b>' + (mesa ? esc(o.table_name || '') : o.pickup_at ? pickupWhen(o.pickup_at) : esc(ck('asap'))) + '</b></div>' + (hm ? '<div><small>' + t('ok_when') + '</small><b>' + hm + '</b></div>' : '') + '</div>' +
        (rows ? '<ul class="ap-ok-list">' + rows + '</ul>' : '') +
        '<p class="ap-ok-total"><span>' + t(isT ? 'ok_total_t' : 'ok_total') + '</span><b>' + money(o.total_cents) + '</b></p></div>' +
        '<p class="ap-ok-note">' + (isT ? t('ok_pay_t') : mesa ? t('ok_table') + ' ' + esc(o.table_name || '') + '.' : t('ok_pick') + '.') + (o.email && !isT ? ' ' + t('ok_mail') + ' <b>' + esc(o.email) + '</b>.' : '') + '</p>' +
        '<p class="ap-ok-help">' + t('ok_help') + ' <a href="' + wa + '" target="_blank" rel="noopener">' + t('ok_wa') + '</a></p>' +
        '</div><div class="cv-sheet-actions"><button type="button" class="cv-ghost" data-okorders>' + t('ok_orders') + '</button><button type="button" class="cv-solid" data-close>' + t('ok_back') + '</button></div>');
      shown = true;
    }
    function poll() {
      window.ROCE_ACCT.rest('GET', '/rest/v1/app_orders?select=ref,mode,table_name,pickup_at,status,payment_status,total_cents,name,email,paid_at,app_order_items(name,qty,variant,extras,unit_cents,note)&ref=eq.' + encodeURIComponent(ret.ref) + '&limit=1').then(function (a) {
        var o = a && a[0]; paint(o);
        if ((!o || (o.payment_status !== 'paid' && o.payment_status !== 'table')) && ++tries < 12) setTimeout(poll, 2500);
      }).catch(function () { if (!shown) paint(null); if (++tries < 12) setTimeout(poll, 2500); });
    }
    poll();
  }
  /* El QR trae un código; se resuelve al nombre real de la mesa (si no existe, se ignora el QR). */
  function resolveTable() {
    if (!S.mesa) return Promise.resolve(null);
    return fetch(B.url + '/rest/v1/rpc/app_resolve_table', { method: 'POST', headers: { apikey: B.anonKey, Authorization: 'Bearer ' + B.anonKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: S.mesa }) })
      .then(function (r) { return r.ok ? r.json() : undefined; })
      .then(function (j) {
        if (j === undefined) return null;                  // sin conexión o error: se deja como está
        var ok = !!(j && j.name);
        if (ok) { S.mesaName = j.name; } else { S.mesa = ''; S.mesaName = ''; if (S.mode === 'mesa') S.mode = 'recoger'; }
        save(); paintMode(); return ok;
      }).catch(function () { return null; });
  }

  /* Lo último que se supo de agotados y precios se pinta al momento; la red lo corrige después sin parpadeos. */
  try { var cachedRows = JSON.parse(localStorage.getItem('roce_avail') || 'null'); if (cachedRows && cachedRows.length) paintAvail(cachedRows); } catch (e) {}
  /* Fotos de los platos: se precargan en segundo plano (con poca prisa y respetando el ahorro de datos) para que se vean al instante al abrir un plato. */
  function warmPhotos() {
    var c = navigator.connection || {}; if (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')) return;
    var urls = []; D.sections.forEach(function (sec) { (sec.groups || []).forEach(function (g) { g.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { if (it.img && urls.indexOf(it.img) < 0) urls.push(it.img); }); }); }); });
    var i = 0, idle = window.requestIdleCallback || function (f) { return setTimeout(f, 200); };
    (function next() { if (i >= urls.length) return; var im = new Image(); im.decoding = 'async'; im.onload = im.onerror = function () { idle(next); }; im.src = urls[i++]; })();
  }
  window.addEventListener('load', function () { setTimeout(warmPhotos, 1500); });
  /* ── Bienvenida: antes de la carta, cada cliente dice si está en el local (escanea su mesa) o si es para recoger ──
     Una vez por visita. No sale a quien ya entra por el QR de una mesa ni al volver del banco. */
  function gateDone() {
    try { sessionStorage.setItem('roce_gate', '1'); } catch (e) {}
    var g = document.getElementById('apGate'); if (!g) return;
    document.documentElement.classList.remove('ap-gate-on'); g.classList.add('is-out'); setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 320);
  }
  function paintGate(g) {
    var lang = L(), arrow = '<i aria-hidden="true">→</i>';
    var icQ = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="M8 8h3v3H8zM13 13h3v3h-3zM14 8h2v2M8 14h2v2"/></svg>';
    var icB = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>';
    var opt = function (act, cls, ic, b, sm) { return '<button type="button" class="ap-gate-o' + cls + '" data-gate="' + act + '">' + ic + '<span><b>' + esc(b) + '</b><small>' + esc(sm) + '</small></span>' + arrow + '</button>'; };
    g.innerHTML = '<div class="ap-gate-in"><div class="ap-gate-top"><img src="/assets/logo/roce-horizontal-black.svg" alt="ROCE"><div class="ap-gate-lang"><button type="button" data-gate="es" aria-pressed="' + (lang !== 'en') + '">ES</button><button type="button" data-gate="en" aria-pressed="' + (lang === 'en') + '">EN</button></div></div>' +
      '<h1>' + esc(t('wl_h')) + '</h1>' + (g.dataset.bad ? '<p class="ap-gate-bad" role="alert">' + esc(t('e_table')) + '</p>' : '') + '<div class="ap-gate-list">' + opt('seat', ' is-dark', icQ, t('wl_seat'), t('wl_seat_s')) + opt('pick', '', icB, t('wl_pick'), t('wl_pick_s')) + '</div>' +
      '<button type="button" class="ap-gate-skip" data-gate="skip">' + esc(t('wl_skip')) + '</button></div>';
  }
  function gate(badQr) {
    var seen = false; try { seen = !!sessionStorage.getItem('roce_gate'); } catch (e) {}
    if (!badQr && (seen || q.get('m') || ret)) return;
    if (document.getElementById('apGate')) return;
    var g = document.createElement('div'); g.id = 'apGate'; g.className = 'ap-gate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true');
    if (badQr) g.dataset.bad = '1';
    paintGate(g); document.body.appendChild(g); document.documentElement.classList.add('ap-gate-on');
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gate]'); if (!b) return; var a = b.dataset.gate;
      if (a === 'es' || a === 'en') { if (window.ROCE_I18N) window.ROCE_I18N.setLang(a); setTimeout(function () { paintGate(g); }, 0); return; }
      if (a === 'seat') { openScan(); return; }      // la bienvenida sigue debajo: si se cierra el escáner sin leer, se vuelve a ella
      S.mode = 'recoger'; save(); paintMode(); gateDone();
    });
  }
  setTimeout(loadShop, 0); setInterval(function () { if (!document.hidden) loadShop(); }, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) loadShop(); });
  paintMode(); paintBar(); mark(); loadAvail(); resolveTable().then(function (ok) { if (q.get('m') && ok === false) gate(true); }); gate(); setTimeout(function () { handleReturn(ret); }, 400);
  /* Precios y agotados al día: Ágora manda en los precios (se sincronizan cada minuto en la base de datos), así que la app los vuelve a leer sola cada 5 segundos mientras la pantalla está abierta. */
  setInterval(function () { if (!document.hidden) loadAvail(); }, 5000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) loadAvail(); });
  /* Desde Ayuda: 'ready' se puede añadir de una vez · 'options' hay que abrir el plato (elegir algo o avisar de alérgenos) · 'off' cerrado, fuera de hora o agotado. */
  function helpItem(id, preset) {
    var li = document.getElementById(id), m = li && /^it-(.+)-(\d+)$/.exec(id); if (!m || li.hasAttribute('data-view')) return null;
    var b = blockOf(m[1]), it = b && b.items[+m[2]]; if (!it) return null;
    var c = { b: b, it: it, base: it, srv: 'copa', qty: 1, variant: -1, mix: null, extras: [], sel: { side: [], prot: [] }, openG: { side: false, prot: false }, note: '', ok: true, sold: false };
    String(preset || '').split(',').forEach(function (x) { var p = x.split(':'); if (c.sel[p[0]] && p[1] !== undefined) c.sel[p[0]].push(+p[1]); });
    var state = !canOrder() || (storeOpen() && !open(b)) || soldOut[itemKey(b, it)] ? 'off' : it.variants || it.pick || it.req || it.alt ? 'options' : 'ready';
    if (state === 'ready') { var keep = cur; cur = c; if (itemAllergenHits().length) state = 'options'; cur = keep; }
    return { state: state, cur: c };
  }
  function addFromHelp(list) {
    var snap = JSON.stringify(S.cart), added = [];
    list.forEach(function (x) { var h = helpItem(x.id, x.preset); if (!h || h.state !== 'ready') return; cur = h.cur; addToCart(true); added.push(x.id); });
    if (added.length) {
      toastUndo(t('added') + (added.length > 1 ? ' · ' + added.length : ''), function () { S.cart = JSON.parse(snap); save(); paintBar(); });
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (x) { /* sin vibración */ }
    }
    return added;
  }
  window.ROCE_APP = { state: S, add: addFromHelp, helpState: function (id, preset) { var h = helpItem(id, preset); return h ? h.state : 'off'; }, openItemById: function (id, preset) {
    var li = document.getElementById(id); if (!li || li.hasAttribute('data-off') || li.hasAttribute('data-view')) return;
    openItem(li); if (!cur) return;
    String(preset || '').split(',').forEach(function (x) { var p = x.split(':'); if (cur.sel[p[0]] && p[1] !== undefined) { cur.sel[p[0]].push(+p[1]); cur.openG[p[0]] = true; } });
    paintItem();
  } };
})();

/* ROCE · App de pedidos: cuenta de cliente (registro obligatorio para pedir con la app).
   Entrada con código por email (sin contraseña) y con Google.
   Habla directamente con la API de Supabase Auth (sin librerías); la clave "anon" es pública. */
(function () {
  'use strict';
  var B = window.ROCE_BACKEND, KEY = 'roce_app_session';
  var PROVIDERS = { google: true };      // proveedores sociales activados en Supabase → Authentication → Providers
  var UI = {
    es: { orders_all: 'Ver todos', sec_me: 'Tus datos', sec_food: 'Para comer', sec_about: 'Sobre ti', optional: 'Opcional', biz_t: 'Necesito factura de empresa', biz_s: 'Actívalo solo si pides como empresa o autónomo.', acct: 'Mi cuenta', login: 'Iniciar sesión', edit_s: 'Editar', photo_change: 'Cambiar foto', photo_add: 'Añadir foto', photo_rm: 'Quitar', photo_h: 'Foto de perfil', crop_p: 'Arrastra la foto para encuadrarla. Amplía con el control o pellizcando.', crop_center: 'Centrar', crop_ok: 'Usar foto', crop_err: 'No hemos podido abrir esa imagen.', crop_zoom: 'Zoom', login_h: 'Inicia sesión', hi_h: 'Hola.', hi_p: 'Entra para pedir y ver tus pedidos.', with_email: 'Continuar con email', email_h: 'Tu email', login_p: 'Te enviaremos un código de 6 cifras. Sin contraseñas.', checking: 'Comprobando…', resend_in: 'Reenviar código en', spam: '¿No llega? Mira en spam. Caduca en 10 minutos.', guest_t: '¿Cómo te llamas?', email: 'Tu email', send: 'Enviar código', code_h: 'Introduce el código', code_p: 'Enviado a', code: 'Código', enter: 'Entrar', other: 'Cambiar email', resend: 'Reenviar código',
      google: 'Continuar con Google', or: 'o', back_menu: 'Volver a la carta', orders_h: 'Mis pedidos', orders_none: 'Todavía no has hecho ningún pedido.', orders_err: 'No hemos podido cargar tus pedidos.', o_mesa: 'A mesa', o_pick: 'Recoger', o_paytable: 'Pago en mesa', o_st_paid: 'Recibido', o_st_preparing: 'En preparación', o_st_ready: 'Listo', o_st_served: 'Servido', o_st_cancelled: 'Anulado', o_refunded: 'Devuelto', o_refunded_part: 'Devuelto', help_h: '¿Necesitas ayuda?', help_p: 'Escríbenos y te ayudamos con tu pedido.', help_wa: 'WhatsApp', help_mail: 'Email', help_order: 'Ayuda con este pedido', help_msg: function (r) { return 'Hola, necesito ayuda con mi pedido ' + r; }, help_msg0: 'Hola, necesito ayuda con la app de ROCE.', guest: 'Continuar sin cuenta', guest_h: 'Continuar sin cuenta', guest_p: 'Solo necesitamos tu nombre para avisarte cuando tu pedido esté listo. No creamos ninguna cuenta ni te pedimos el email.', guest_name: 'Tu nombre', guest_go: 'Continuar', back: 'Volver', err_name: 'Escribe tu nombre.', err_guest: 'No hemos podido continuar sin cuenta. Inténtalo de nuevo o entra con tu email.', guest_tag: 'Pedido sin cuenta', prof_h: 'Completa tu perfil', prof_p: 'Cuéntanos un poco sobre ti para atenderte mejor y avisarte cuando tu pedido esté listo. Lo marcado con * es obligatorio.', name: 'Nombre', phone: 'Teléfono (opcional)', mkt: 'Quiero recibir novedades y ventajas de ROCE por email (puedes darte de baja cuando quieras).',
      save: 'Guardar', add_mail: 'Añadir mi email', add_mail_p: 'Esta cuenta no tiene email. Te enviamos un código para confirmarlo y así podrás entrar desde cualquier móvil; no pierdes lo que has escrito.', hello: 'Hola', sec_comm: 'Comunicaciones', last: 'Apellidos', birthday: 'Cumpleaños', gender: 'Género (para conocerte mejor)', g_m: 'Masculino', g_f: 'Femenino', g_o: 'Otro', g_n: 'Prefiero no decirlo', postal: 'Código postal', diet: 'Dieta', d_none: 'Ninguna', d_veg: 'Vegetariana', d_vegan: 'Vegana', d_pesc: 'Pescetariana', d_gf: 'Sin gluten', d_lf: 'Sin lactosa', d_keto: 'Keto', allergies: 'Alergias e intolerancias', email_ro: 'Email', mk_email: 'Quiero recibir novedades y ventajas de ROCE por email.', mk_wa: 'Quiero recibir novedades y ventajas de ROCE por WhatsApp.', heard: 'Cómo nos conociste', h_ig: 'Instagram', h_gg: 'Google', h_fr: 'Un amigo', h_walk: 'Pasaba por la puerta', h_ev: 'Un evento de ROCE', h_other: 'Otro', pick: 'Elige', bill_name: 'Razón social', bill_tax: 'NIF / CIF', bill_addr: 'Dirección fiscal', bill_cp: 'Código postal', bill_city: 'Ciudad', err_phone: 'Añade un teléfono válido para guardar tu perfil (solo lo usamos para avisarte de tus pedidos).', saved: 'Cambios guardados', photo_saved: 'Foto guardada', photo_e_row: 'No encontramos tu perfil. Guarda primero tu nombre y teléfono y vuelve a intentarlo.', photo_e_sess: 'Tu sesión ha caducado. Cierra sesión, vuelve a entrar y repite la foto.', photo_e_big: 'No hemos podido guardar esta foto. Prueba con otra o repite el encuadre.', photo_e_gen: 'No se ha podido guardar la foto', del: 'Eliminar cuenta', del_h: '¿Eliminar tu cuenta?', del_p: 'Borraremos tu perfil y tu acceso. Tus pedidos se conservan sin datos personales (obligación fiscal). No se puede deshacer.', del_yes: 'Sí, eliminar', back: 'Volver', hello2: 'Hola', logout: 'Cerrar sesión', edit: 'Editar perfil', close: 'Cerrar', legal: 'Al continuar aceptas nuestra', privacy: 'política de privacidad', err_email: 'Escribe un email válido.', err_code: 'El código no es válido o ha caducado.', err_send: 'No hemos podido enviar el código. Inténtalo de nuevo en un minuto.', err_google: 'No hemos podido entrar con Google. Inténtalo de nuevo o usa el código por email.', err_name: 'Escribe tu nombre.', err_net: 'Sin conexión. Inténtalo de nuevo.', sent: 'Código enviado.', ok_in: 'Sesión iniciada.' },
    en: { orders_all: 'See all', sec_me: 'Your details', sec_food: 'Food', sec_about: 'About you', optional: 'Optional', biz_t: 'I need a company invoice', biz_s: 'Only if you order as a business.', acct: 'My account', login: 'Sign in', edit_s: 'Edit', photo_change: 'Change photo', photo_add: 'Add photo', photo_rm: 'Remove', photo_h: 'Profile photo', crop_p: 'Drag the photo to frame it. Zoom with the slider or by pinching.', crop_center: 'Center', crop_ok: 'Use photo', crop_err: "We couldn't open that image.", crop_zoom: 'Zoom', login_h: 'Sign in', hi_h: 'Hi.', hi_p: 'Sign in to order and see your orders.', with_email: 'Continue with email', email_h: 'Your email', login_p: "We'll send you a 6-digit code. No passwords.", checking: 'Checking…', resend_in: 'Resend code in', spam: 'Not there? Check spam. It expires in 10 minutes.', guest_t: "What's your name?", email: 'Your email', send: 'Send code', code_h: 'Enter the code', code_p: 'Sent to', code: 'Code', enter: 'Sign in', other: 'Change email', resend: 'Resend code',
      google: 'Continue with Google', or: 'or', back_menu: 'Back to the menu', orders_h: 'My orders', orders_none: "You haven't placed any orders yet.", orders_err: "We couldn't load your orders.", o_mesa: 'Table', o_pick: 'Pickup', o_paytable: 'Pay at the table', o_st_paid: 'Received', o_st_preparing: 'Preparing', o_st_ready: 'Ready', o_st_served: 'Served', o_st_cancelled: 'Cancelled', o_refunded: 'Refunded', o_refunded_part: 'Refunded', help_h: 'Need help?', help_p: 'Message us and we will help you with your order.', help_wa: 'WhatsApp', help_mail: 'Email', help_order: 'Help with this order', help_msg: function (r) { return 'Hi, I need help with my order ' + r; }, help_msg0: 'Hi, I need help with the ROCE app.', guest: 'Continue without an account', guest_h: 'Continue without an account', guest_p: "We only need your name to let you know when your order is ready. We don't create an account or ask for your email.", guest_name: 'Your name', guest_go: 'Continue', back: 'Back', err_name: 'Enter your name.', err_guest: "We couldn't continue without an account. Try again or sign in with your email.", guest_tag: 'Order without an account', prof_h: 'Complete your profile', prof_p: 'Tell us a bit about you so we can serve you better and let you know when your order is ready. Fields marked * are required.', name: 'Name', phone: 'Phone (optional)', mkt: 'I want to receive ROCE news and perks by email (unsubscribe any time).',
      save: 'Save', add_mail: 'Add my email', add_mail_p: "This account has no email. We'll send you a code to confirm it so you can sign in from any phone; what you've typed is kept.", hello: 'Hi', sec_comm: 'Communications', last: 'Last name', birthday: 'Birthday', gender: 'Gender (to know you better)', g_m: 'Male', g_f: 'Female', g_o: 'Other', g_n: 'Prefer not to say', postal: 'Postcode', diet: 'Diet', d_none: 'None', d_veg: 'Vegetarian', d_vegan: 'Vegan', d_pesc: 'Pescatarian', d_gf: 'Gluten-free', d_lf: 'Lactose-free', d_keto: 'Keto', allergies: 'Allergies and intolerances', email_ro: 'Email', mk_email: 'I want to receive ROCE news and perks by email.', mk_wa: 'I want to receive ROCE news and perks by WhatsApp.', heard: 'How did you find us', h_ig: 'Instagram', h_gg: 'Google', h_fr: 'A friend', h_walk: 'Walked past', h_ev: 'A ROCE event', h_other: 'Other', pick: 'Choose', bill_name: 'Company name', bill_tax: 'Tax ID', bill_addr: 'Billing address', bill_cp: 'Postcode', bill_city: 'City', err_phone: 'Add a valid phone number to save your profile (we only use it to tell you about your orders).', saved: 'Changes saved', photo_saved: 'Photo saved', photo_e_row: "We can't find your profile. Save your name and phone first and try again.", photo_e_sess: 'Your session has expired. Sign out, sign in again and retry the photo.', photo_e_big: "We couldn't save this photo. Try another one or frame it again.", photo_e_gen: "Couldn't save the photo", del: 'Delete account', del_h: 'Delete your account?', del_p: "We'll delete your profile and access. Your orders are kept without personal data (tax requirement). This can't be undone.", del_yes: 'Yes, delete', back: 'Back', hello2: 'Hi', logout: 'Sign out', edit: 'Edit profile', close: 'Close', legal: 'By continuing you accept our', privacy: 'privacy policy', err_email: 'Enter a valid email.', err_code: 'The code is invalid or has expired.', err_send: "We couldn't send the code. Try again in a minute.", err_google: "We couldn't sign you in with Google. Try again or use the email code.", err_name: 'Enter your name.', err_net: 'No connection. Try again.', sent: 'Code sent.', ok_in: 'Signed in.' }
  };
  var L = function () { return document.documentElement.lang === 'en' ? 'en' : 'es'; };
  var t = function (k) { return UI[L()][k]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ── Sesión ── */
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function store(s) { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) {} }
  function fromTokens(r) { return r && r.access_token ? { access_token: r.access_token, refresh_token: r.refresh_token, expires_at: Date.now() + ((r.expires_in || 3600) * 1000), user: r.user ? { id: r.user.id, email: r.user.email } : null, anon: !!(r.user && r.user.is_anonymous) } : null; }
  function api(path, body, token) {
    return fetch(B.url + path, { method: 'POST', headers: { apikey: B.anonKey, Authorization: 'Bearer ' + (token || B.anonKey), 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
      .then(function (r) { return r.text().then(function (x) { var j = {}; try { j = x ? JSON.parse(x) : {}; } catch (e) {} if (!r.ok) { var e = new Error(j.msg || j.message || j.error_description || ('http_' + r.status)); e.status = r.status; e.body = j; throw e; } return j; }); });
  }
  var S = load();
  function jwtData(tok) { try { var p = String(tok).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return JSON.parse(decodeURIComponent(escape(atob(p)))); } catch (e) { return {}; } }
  /* Vuelta de Google: la sesión ya la guarda el script de index.html; aquí solo se mira si acaba de volver, para seguir donde estaba. */
  var back = ''; try { back = sessionStorage.getItem('roce_oauth') || ''; sessionStorage.removeItem('roce_oauth'); } catch (e) {}
  function session() {
    if (!S) return Promise.resolve(null);
    if (S.expires_at - Date.now() > 60000) return Promise.resolve(S);
    return api('/auth/v1/token?grant_type=refresh_token', { refresh_token: S.refresh_token }).then(function (r) { S = fromTokens(r); store(S); return S; }).catch(function () { S = null; store(null); return null; });
  }
  function rest(method, path, body, retried) {
    return session().then(function (s) {
      if (!s) throw new Error('no_session');
      return fetch(B.url + path, { method: method, headers: { apikey: B.anonKey, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: body ? JSON.stringify(body) : undefined })
        .then(function (r) { return r.text().then(function (x) {
          var j = null; try { j = x ? JSON.parse(x) : null; } catch (e) {}
          if (r.status === 401 && !retried && S && S.refresh_token) {   /* el reloj del móvil o el servidor dicen que el token caducó: se renueva una vez */
            return api('/auth/v1/token?grant_type=refresh_token', { refresh_token: S.refresh_token }).then(function (t2) { S = fromTokens(t2); store(S); return rest(method, path, body, true); });
          }
          if (!r.ok) { var e = new Error((j && (j.message || j.msg)) || 'http_' + r.status); e.status = r.status; throw e; }
          return j;
        }); });
    });
  }
  var profile = null;
  /* Siempre por el id de la sesión: el personal del local puede leer todos los clientes y sin este filtro se mostraba el perfil de otra persona (y la foto no se podía guardar). */
  function getProfile() { return rest('GET', '/rest/v1/app_customers?select=*&id=eq.' + encodeURIComponent((S && S.user && S.user.id) || '00000000-0000-0000-0000-000000000000') + '&limit=1').then(function (a) { profile = a && a[0] || null; syncFilters(false); return profile; }); }
  /* Las alergias y la dieta del perfil se aplican solas a los filtros de la carta y de la Ayuda. */
  var DIETMAP = { vegetariana: 'veg', vegana: 'vegan', pescetariana: 'pesc', sin_gluten: 'gf', sin_lactosa: 'lf' };
  function syncFilters(force) {
    var C = window.CARTA_API; if (!C || !profile) return;
    var key = 'roce_profile_filters', done = false; try { done = sessionStorage.getItem(key) === '1'; } catch (e) {}
    if (done && !force) return;
    var cur = C.F(), al = (profile.allergies || []).slice(), diet = DIETMAP[profile.diet] ? [DIETMAP[profile.diet]] : [];
    if (!al.length && !diet.length) return;
    C.setF({ al: al, diet: diet, ing: cur.ing || { m: 'sin', k: [] } });
    try { sessionStorage.setItem(key, '1'); } catch (e) {}
  }

  /* ── Diálogo ── */
  var dlg = document.getElementById('apDlg'), box = document.getElementById('apDlgIn'), after = null, state = { email: '' };
  function show(h) { box.innerHTML = h; if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); } box.setAttribute('tabindex', '-1'); try { box.focus({ preventScroll: true }); } catch (e) {} }
  function msg(m, ok) { var e = document.getElementById('apAcMsg'); if (e) { e.textContent = m || ''; e.className = 'ap-msg' + (ok ? ' is-ok' : ''); } }
  /* Avisos que siempre se ven: dentro de la hoja (encima de los botones) y, al cerrarla, en la página. */
  function flash(m, ok) {
    var old = box.querySelector('.ap-dlg-toast'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'ap-dlg-toast' + (ok ? ' is-ok' : ''); d.setAttribute('role', ok ? 'status' : 'alert'); d.textContent = (ok ? '✓ ' : '') + m; box.appendChild(d);
    setTimeout(function () { d.classList.add('is-on'); }, 20);
    setTimeout(function () { d.classList.remove('is-on'); setTimeout(function () { if (d.parentNode) d.remove(); }, 300); }, 3600);
  }
  var pageToastT = 0;
  function pageToast(m) {
    var d = document.getElementById('apToast'); if (!d) { d = document.createElement('div'); d.id = 'apToast'; d.className = 'ap-toast'; d.setAttribute('role', 'status'); document.body.appendChild(d); }
    d.textContent = '✓ ' + m; d.classList.add('is-on'); clearTimeout(pageToastT); pageToastT = setTimeout(function () { d.classList.remove('is-on'); }, 2800);
  }
  function badField(id, m) {
    var e = document.getElementById(id); flash(m);
    if (e) { e.classList.add('is-err'); try { e.scrollIntoView({ block: 'center', behavior: 'smooth' }); e.focus({ preventScroll: true }); } catch (x) { /* sin scroll */ } }
  }
  document.addEventListener('input', function (e) { if (e.target && e.target.classList && e.target.classList.contains('is-err')) e.target.classList.remove('is-err'); });
  function busy(b, on) { if (b) { b.disabled = !!on; b.classList.toggle('is-busy', !!on); b.setAttribute('aria-busy', on ? 'true' : 'false'); } }
  var legal = function () { return '<p class="ap-legal">' + t('legal') + ' <a href="https://roce.es/privacidad.html" target="_blank" rel="noopener">' + t('privacy') + '</a>.</p>'; };

  /* Botón propio de Google: se va a su pantalla y vuelve con la sesión (ver «Vuelta de Google» arriba). */
  function gBtn(attrs) { return '<button type="button" ' + attrs + '><svg class="ap-g" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span>' + t('google') + '</span></button>'; }
  /* Entrar: una sola columna, todo del mismo ancho y alto. Arriba, volver (si hay paso anterior) y cerrar. */
  var MAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/, CODE_LEN = 6;
  function ico(d, n) { return '<svg viewBox="0 0 24 24" width="' + (n || 20) + '" height="' + (n || 20) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  function authShow(backAct, body) {
    show('<div class="au"><div class="au-nav">' + (backAct ? '<button type="button" class="au-ic" data-acct="' + backAct + '" aria-label="' + t('back') + '">' + ico('<path d="M15 5l-7 7 7 7"/>') + '</button>' : '<span></span>') +
      '<button type="button" class="au-ic" data-acct="close" aria-label="' + t('close') + '">' + ico('<path d="M6 6l12 12M18 6L6 18"/>') + '</button></div>' + body + '</div>');
  }
  function head(title, sub) { return '<h2>' + title + '</h2>' + (sub ? '<p class="au-sub">' + sub + '</p>' : ''); }
  var MSG = '<p class="ap-msg" id="apAcMsg" role="status" aria-live="polite"></p>';
  function guestLink() { return after ? '<button type="button" class="au-text" data-acct="guest">' + esc(t('guest')) + '</button>' : ''; }
  /* El botón principal se enciende solo cuando el campo ya vale; con Intro en el teclado se pulsa. */
  function wire(input, btn, ok) {
    if (!input || !btn) return;
    function sync() { if (!btn.classList.contains('is-busy')) btn.disabled = !ok(input.value); }
    input.addEventListener('input', function () { msg(''); sync(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } });
    sync();
  }
  /* Primero se elige cómo entrar (Google o email); el email se escribe en un segundo paso. */
  function viewLogin() {
    if (PROVIDERS.google && !state.emailStep) {
      authShow('', head(t('login_h'), t('hi_p')) + gBtn('class="au-btn is-light" data-acct="google"') +
        '<button type="button" class="au-btn" data-acct="emailstep">' + ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>') + '<span>' + t('with_email') + '</span></button>' + guestLink() + MSG + legal());
      return;
    }
    authShow(PROVIDERS.google ? 'loginback' : '', head(t('email_h'), t('login_p')) +
      '<input class="au-field" id="apAcEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="nombre@email.com" aria-label="' + t('email') + '" enterkeyhint="send" value="' + esc(state.email) + '">' + MSG +
      '<button type="button" class="au-btn" data-acct="send">' + t('send') + '</button>' + (PROVIDERS.google ? '' : guestLink()) + legal());
    var m = document.getElementById('apAcEmail');
    wire(m, box.querySelector('[data-acct="send"]'), function (v) { return MAIL_RE.test(v.trim()); });
    if (m) m.focus();   // en el mismo toque: así el iPhone abre el teclado
  }
  /* Pedir sin cuenta: sesión anónima de Supabase (usuario sin email) + solo el nombre. El pedido y el pago funcionan igual que con cuenta. */
  function viewGuest() {
    authShow('guestback', head(t('guest_t'), t('guest_p')) +
      '<input class="au-field" id="apGuestName" autocomplete="given-name" maxlength="80" placeholder="' + t('guest_name') + '" aria-label="' + t('guest_name') + '" enterkeyhint="done" value="' + esc(state.gname || (profile && profile.name) || '') + '">' + MSG +
      '<button type="button" class="au-btn" data-acct="guestgo">' + t('guest_go') + '</button>' + legal());
    var gi = document.getElementById('apGuestName');
    wire(gi, box.querySelector('[data-acct="guestgo"]'), function (v) { return v.trim().length >= 2; });
    if (gi) gi.focus();
  }
  function guestGo(btn) {
    var name = ((document.getElementById('apGuestName') || {}).value || '').trim();
    if (name.length < 2) { msg(t('err_name')); return; }
    state.gname = name; busy(btn, true);
    var open = S && S.anon ? Promise.resolve() : api('/auth/v1/signup', { data: { app: 'roce-app', guest: true } }).then(function (r) { S = fromTokens(r); if (!S || !S.anon) throw new Error('no_guest'); store(S); });
    open.then(function () { return rest('POST', '/rest/v1/rpc/app_customer_save', { p_name: name, p_phone: '', p_lang: L(), p_marketing: false }); })
      .then(function () { return getProfile(); })
      .then(function () { if (dlg.open) dlg.close(); var cb = after; after = null; paintEntry(); if (cb) cb(); })
      .catch(function () { msg(t('err_guest')); busy(btn, false); });
  }
  /* Código: seis casillas sobre un único campo (así funciona el autorrelleno del iPhone y pegar). Al escribir la sexta cifra se entra solo. */
  function viewCode() {
    authShow('other', head(t('code_h'), t('code_p') + ' <b>' + esc(state.email) + '</b>') +
      '<div class="au-code" id="auCode"><input id="apAcCode" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" enterkeyhint="done" aria-label="' + t('code') + '">' + new Array(CODE_LEN + 1).join('<span aria-hidden="true"></span>') + '</div>' + MSG +
      '<button type="button" class="au-btn" data-acct="verify">' + t('enter') + '</button>' +
      '<button type="button" class="au-text" data-acct="resend" id="apResend">' + t('resend') + '</button><p class="au-note">' + t('spam') + '</p>');
    var c = document.getElementById('apAcCode'), btn = box.querySelector('[data-acct="verify"]');
    if (c) {
      wire(c, btn, function (v) { return v.length === CODE_LEN; });
      c.addEventListener('input', function () {
        var v = c.value.replace(/\D/g, '').slice(0, CODE_LEN); if (v !== c.value) c.value = v;
        paintCode(); btn.disabled = v.length !== CODE_LEN || btn.classList.contains('is-busy');
        if (v.length === CODE_LEN) btn.click();
      });
      c.addEventListener('focus', paintCode); c.addEventListener('blur', paintCode);
      c.focus(); paintCode();
    }
    resendTimer();
  }
  function paintCode() {
    var c = document.getElementById('apAcCode'); if (!c) return;
    var cells = c.parentNode.querySelectorAll('span'), v = c.value, on = document.activeElement === c;
    for (var k = 0; k < cells.length; k++) { cells[k].textContent = v.charAt(k); cells[k].classList.toggle('is-cur', on && k === Math.min(v.length, cells.length - 1)); }
  }
  /* Código equivocado: las casillas tiemblan y se vacían para escribirlo otra vez. */
  function codeReset() {
    var c = document.getElementById('apAcCode'), w = document.getElementById('auCode'), b = box.querySelector('[data-acct="verify"]'); if (!c || !w) return;
    c.value = ''; if (b) b.disabled = true; w.classList.remove('is-bad'); void w.offsetWidth; w.classList.add('is-bad'); c.focus(); paintCode();
  }
  var resendT = 0;
  function resendTimer() {
    var el = document.getElementById('apResend'); if (!el) return;
    var left = 30; clearInterval(resendT);
    function paint() { el.textContent = left > 0 ? t('resend_in') + ' 0:' + (left < 10 ? '0' : '') + left : t('resend'); el.disabled = left > 0; }
    paint();
    resendT = setInterval(function () { if (!el.isConnected) { clearInterval(resendT); return; } left--; paint(); if (left <= 0) clearInterval(resendT); }, 1000);
  }
  var DIETS = [['', 'd_none'], ['vegetariana', 'd_veg'], ['vegana', 'd_vegan'], ['pescetariana', 'd_pesc'], ['sin_gluten', 'd_gf'], ['sin_lactosa', 'd_lf'], ['keto', 'd_keto']];
  var GENDERS = [['', 'pick'], ['masculino', 'g_m'], ['femenino', 'g_f'], ['otro', 'g_o'], ['no_decir', 'g_n']];
  var HEARD = [['', 'pick'], ['instagram', 'h_ig'], ['google', 'h_gg'], ['amigo', 'h_fr'], ['puerta', 'h_walk'], ['evento', 'h_ev'], ['otro', 'h_other']];
  var draft = null;
  function opts(list, cur) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === (cur || '') ? ' selected' : '') + '>' + esc(t(o[1])) + '</option>'; }).join(''); }
  function readDraft() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
    if (!document.getElementById('apPfName')) return;
    var biz = !!(document.getElementById('apPfBiz') || {}).checked;   /* sin factura de empresa, esos datos no se guardan */
    draft = { name: g('apPfName'), last_name: g('apPfLast'), birthday: g('apPfBday'), gender: g('apPfGender'), postal_code: g('apPfCp'), diet: g('apPfDiet'), allergies: draft ? draft.allergies : [],
      phone: g('apPfPhone'), marketing_optin: !!document.getElementById('apPfMk').checked, marketing_whatsapp: !!document.getElementById('apPfWa').checked, heard_from: g('apPfHeard'),
      billing_name: biz ? g('apPfBn') : '', billing_tax_id: biz ? g('apPfBt') : '', billing_address: biz ? g('apPfBa') : '', billing_postal: biz ? g('apPfBc') : '', billing_city: biz ? g('apPfBy') : '', biz: biz, avatar: draft ? draft.avatar : undefined };
  }
  function photoBlock(p) {
    var src = curAvatar(), ini = initialOf(p.name || (profile && profile.name));
    return '<div class="ap-photo-ed"><button type="button" class="ap-av ap-av-lg' + (src ? ' has-img' : '') + '" data-acct="photo" aria-label="' + esc(t('photo_h')) + '">' + avInner(src, ini) + '<span class="ap-av-cam" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg></span></button>' +
      '<div class="ap-photo-btns"><b>' + esc(t('photo_h')) + '</b><div><button type="button" class="ap-pill" data-acct="photo">' + esc(src ? t('photo_change') : t('photo_add')) + '</button>' + (src ? ' <button type="button" class="ap-pill ap-pill-ghost" data-acct="photo-rm">' + esc(t('photo_rm')) + '</button>' : '') + '</div></div>' +
      '<input type="file" id="apPfFile" accept="image/*" hidden></div>';
  }
  /* Editor de encuadre: se arrastra la foto dentro del círculo y se amplía con el control o pellizcando; se guarda el cuadrado visible (320×320). */
  function viewCrop(url) {
    panel(t('photo_h'), '<p class="rx-p">' + t('crop_p') + '</p>' +
      '<div class="ap-crop" data-nodrag><div class="ap-crop-stage" id="apCropStage"><img id="apCropImg" alt="" draggable="false"></div></div>' +
      '<div class="ap-crop-zoom"><span aria-hidden="true">−</span><input type="range" id="apCropZoom" min="1" max="4" step="0.01" value="1" aria-label="' + esc(t('crop_zoom')) + '"><span aria-hidden="true">+</span></div>' +
      '<p class="ap-crop-c"><button type="button" class="ap-link" id="apCropReset">' + t('crop_center') + '</button></p>' + MSG,
      '<button type="button" class="rx-btn" data-acct="crop-ok" id="apCropOk" disabled>' + t('crop_ok') + '</button><button type="button" class="rx-link" data-acct="crop-cancel">' + t('back') + '</button>');
    var st = document.getElementById('apCropStage'), im = document.getElementById('apCropImg'), zr = document.getElementById('apCropZoom'), ok = document.getElementById('apCropOk');
    var D = 0, W = 0, H = 0, s0 = 1, z = 1, tx = 0, ty = 0, ptr = {}, pinch = 0;
    function clamp() { var sc = s0 * z; tx = Math.min(0, Math.max(D - W * sc, tx)); ty = Math.min(0, Math.max(D - H * sc, ty)); }
    function apply() { clamp(); var sc = s0 * z; im.style.width = (W * sc) + 'px'; im.style.height = (H * sc) + 'px'; im.style.transform = 'translate(' + tx + 'px,' + ty + 'px)'; zr.value = z; }
    function zoomAt(nz, cx, cy) { nz = Math.max(1, Math.min(4, nz)); var k = nz / z; tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; z = nz; apply(); }
    function center() { z = 1; tx = (D - W * s0) / 2; ty = (D - H * s0) / 2; apply(); }
    im.onload = function () { D = st.clientWidth; W = im.naturalWidth; H = im.naturalHeight; s0 = Math.max(D / W, D / H); center(); ok.disabled = false; };
    im.onerror = function () { msg(t('crop_err')); };
    im.src = url;
    function pos(e) { var r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    st.addEventListener('pointerdown', function (e) { try { st.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ } ptr[e.pointerId] = pos(e); pinch = 0; e.preventDefault(); });
    st.addEventListener('pointermove', function (e) {
      if (!ptr[e.pointerId]) return; var n = pos(e), ids = Object.keys(ptr);
      if (ids.length >= 2) {
        var o = ptr[ids[0]], o2 = ptr[ids[1]]; ptr[e.pointerId] = n; var a = ptr[ids[0]], b = ptr[ids[1]];
        var d1 = Math.hypot(o.x - o2.x, o.y - o2.y), d2 = Math.hypot(a.x - b.x, a.y - b.y);
        if (d1 > 0) zoomAt(z * d2 / d1, (a.x + b.x) / 2, (a.y + b.y) / 2);
      } else { tx += n.x - ptr[e.pointerId].x; ty += n.y - ptr[e.pointerId].y; ptr[e.pointerId] = n; apply(); }
      e.preventDefault();
    });
    function up(e) { delete ptr[e.pointerId]; }
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    st.addEventListener('wheel', function (e) { e.preventDefault(); var p = pos(e); zoomAt(z * (e.deltaY < 0 ? 1.08 : 1 / 1.08), p.x, p.y); }, { passive: false });
    zr.addEventListener('input', function () { zoomAt(parseFloat(zr.value), D / 2, D / 2); });
    document.getElementById('apCropReset').addEventListener('click', center);
    cropOut = function () {
      var c = document.createElement('canvas'), N = 320, k = N / D, sc = s0 * z; c.width = c.height = N;
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, N, N); x.imageSmoothingQuality = 'high';
      x.drawImage(im, tx * k, ty * k, W * sc * k, H * sc * k);
      var q = 0.86, o = c.toDataURL('image/jpeg', q);
      while (o.length > 90000 && q > 0.4) { q -= 0.08; o = c.toDataURL('image/jpeg', q); }   /* una foto muy detallada puede pasar del límite: se baja la calidad hasta que quepa */
      return o;
    };
  }
  var cropOut = null, cropFrom = 'profile';
  /* La foto se guarda en cuanto se acepta el encuadre (no depende de que el resto del perfil esté completo). */
  /* Qué ha pasado al guardar la foto (antes todo salía como «Sin conexión»). */
  function photoErr(x) {
    var m = (x && x.message) || '', st = x && x.status;
    if (m === 'no_row') return t('photo_e_row');
    if (m === 'no_session' || st === 401 || st === 403) return t('photo_e_sess');
    if (st === 400 || st === 413 || /check|avatar|too large/i.test(m)) return t('photo_e_big');
    if (st === undefined) return t('err_net');
    return t('photo_e_gen') + ' (' + st + ')';
  }
  function saveAvatar(val) {
    /* El id sale del propio perfil (lo que ve la base de datos); el de la sesión solo si aún no hay perfil. Un id vacío o distinto hacía que no se tocara ninguna fila y salía «Sin conexión». */
    var uid = (profile && profile.id) || (S && S.user && S.user.id) || '';
    if (!uid) return Promise.reject(new Error('no_session'));
    return rest('PATCH', '/rest/v1/app_customers?id=eq.' + encodeURIComponent(uid), { avatar: val || null }).then(function (r) {
      if (!r || !r.length) throw new Error('no_row');
      if (profile) profile.avatar = val || ''; paintEntry();
    });
  }
  function backFromCrop() { if (cropFrom === 'account') viewAccount(); else viewProfile(); }
  /* Hojas de la cuenta: cerrar arriba, título grande, bloques blancos y un solo botón (como la caja de pago). */
  function panel(title, body, actions, back) {
    show('<div class="rx"><div class="rx-top">' + (back ? '<button type="button" class="rx-x" data-acct="' + back + '" aria-label="' + t('back') + '">' + ico('<path d="M15 5l-7 7 7 7"/>') + '</button>' : '<span></span>') + '<button type="button" class="rx-x" data-acct="close" aria-label="' + t('close') + '">' + ico('<path d="M6 6l12 12M18 6L6 18"/>') + '</button></div><h2 class="rx-h">' + title + '</h2>' +
      '<div class="cv-sheet-body">' + body + '</div><div class="cv-sheet-actions rx-act">' + actions + '</div></div>');
  }
  function card(title, inner) { return '<section class="rx-card">' + (title ? '<h3>' + title + '</h3>' : '') + inner + '</section>'; }
  function field(id, label, val, extra) { return '<label class="rx-f"><span>' + label + '</span><input class="ap-in rx-in" id="' + id + '" value="' + esc(val || '') + '" ' + (extra || '') + '></label>'; }
  function select(id, label, list, cur) { return '<label class="rx-f"><span>' + label + '</span><select class="ap-in rx-in" id="' + id + '">' + opts(list, cur) + '</select></label>'; }
  function toggle(id, label, on, sub) { return '<label class="rx-sw"><span>' + label + (sub ? '<small>' + sub + '</small>' : '') + '</span><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><i aria-hidden="true"></i></label>'; }
  function viewProfile() {
    var p = draft || profile || {}, al = (draft ? draft.allergies : (profile && profile.allergies)) || [];
    if (!draft) draft = { allergies: al.slice() };
    var D = window.CARTA, em = (S && S.user && S.user.email) || p.email || '';
    var chips = (D && D.allergens ? D.allergens : []).map(function (a) { return '<button type="button" class="rx-chip" data-pfal="' + a.n + '" aria-pressed="' + (draft.allergies.indexOf(a.n) !== -1) + '">' + esc(a[L()] || a.es) + '</button>'; }).join('');
    var biz = draft.biz !== undefined ? draft.biz : !!(p.billing_name || p.billing_tax_id || p.billing_address || p.billing_postal || p.billing_city);
    panel(profile && profile.name ? t('edit') : t('prof_h'),
      card('', photoBlock(p)) +
      card(t('sec_me'), field('apPfName', t('name') + ' *', p.name, 'autocomplete="given-name" maxlength="80"') + field('apPfLast', t('last'), p.last_name, 'autocomplete="family-name" maxlength="100"') +
        field('apPfPhone', t('phone').replace(' (opcional)', '').replace(' (optional)', '') + ' *', p.phone, 'type="tel" inputmode="tel" autocomplete="tel" maxlength="30"') +
        (em ? '<label class="rx-f"><span>' + t('email_ro') + '</span><input class="ap-in rx-in" value="' + esc(em) + '" disabled></label>' : '<p class="rx-p">' + t('add_mail_p') + '</p><button type="button" class="rx-btn is-light" data-acct="addmail">' + t('add_mail') + '</button>')) +
      card(t('sec_food'), select('apPfDiet', t('diet'), DIETS, p.diet) + '<p class="rx-l">' + t('allergies') + '</p><div class="rx-chips">' + chips + '</div>') +
      card(t('sec_about') + ' <small>' + t('optional') + '</small>', field('apPfBday', t('birthday'), p.birthday, 'type="date" max="' + new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date()) + '"') +
        select('apPfGender', t('gender'), GENDERS, p.gender) + field('apPfCp', t('postal'), p.postal_code, 'inputmode="numeric" autocomplete="postal-code" maxlength="10"') + select('apPfHeard', t('heard'), HEARD, p.heard_from)) +
      card(t('sec_comm'), toggle('apPfMk', t('mk_email'), p.marketing_optin) + toggle('apPfWa', t('mk_wa'), p.marketing_whatsapp)) +
      card('', toggle('apPfBiz', t('biz_t'), biz, t('biz_s')) + '<div id="apPfBill"' + (biz ? '' : ' hidden') + '>' + field('apPfBn', t('bill_name'), p.billing_name, 'maxlength="120" autocomplete="organization"') + field('apPfBt', t('bill_tax'), p.billing_tax_id, 'maxlength="30" autocapitalize="characters"') +
        field('apPfBa', t('bill_addr'), p.billing_address, 'maxlength="160"') + field('apPfBc', t('bill_cp'), p.billing_postal, 'inputmode="numeric" maxlength="10"') + field('apPfBy', t('bill_city'), p.billing_city, 'maxlength="80"') + '</div>') +
      (profile && profile.name ? '<p class="rx-del"><button type="button" class="rx-link is-danger" data-acct="delete">' + t('del') + '</button></p>' : '') + MSG,
      '<button type="button" class="rx-btn" data-acct="save">' + t('save') + '</button>');
  }
  function viewDelete() {
    panel(t('del_h'), card('', '<p class="rx-p">' + t('del_p') + '</p>') + MSG,
      '<button type="button" class="rx-btn is-danger" data-acct="delete-yes">' + t('del_yes') + '</button><button type="button" class="rx-link" data-acct="edit">' + t('back') + '</button>');
  }
  function viewAccount() {
    draft = null;
    var p = profile || {}, em = (S && S.anon) ? t('guest_tag') : ((S && S.user && S.user.email) || p.email || '');
    var ini = initialOf(p.name);
    panel(t('hello') + (p.name ? ', ' + esc(String(p.name).trim().split(/\s+/)[0]) : ''),
      '<div class="ap-prof"><button type="button" class="ap-av' + (p.avatar ? ' has-img' : '') + '" data-acct="photo" aria-label="' + esc(t('photo_change')) + '">' + avInner(p.avatar, ini) + '<span class="ap-av-cam" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg></span></button><input type="file" id="apPfFile" accept="image/*" hidden><div class="ap-prof-t"><b>' + esc(p.name || '') + '</b><span>' + esc(em) + '</span></div><button type="button" class="ap-pill" data-acct="edit">' + t('edit_s') + '</button></div>',
      '<button type="button" class="rx-btn" data-acct="close">' + t('back_menu') + '</button><button type="button" class="rx-link" data-acct="logout">' + t('logout') + '</button>');
    var bd = box.querySelector('.cv-sheet-body');
    if (bd) { var sec = document.createElement('section'); sec.className = 'ap-orders'; sec.innerHTML = '<h3 class="ap-orders-h">' + esc(t('orders_h')) + '</h3><div id="apOrders"><p class="ap-meta">…</p></div>'; bd.appendChild(sec); loadOrders(); }
  }
  /* Historial de pedidos de esta cuenta (solo los suyos: la base de datos filtra por usuario). */
  function money(c) { return (c / 100).toLocaleString(L() === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: c % 100 ? 2 : 0 }); }
  var SUPPORT_WA = '34614073163', SUPPORT_MAIL = 'reservas@roce.es';
  function helpLinks(ref) {
    var msg = ref ? t('help_msg')(ref) : t('help_msg0');
    return '<a class="ap-help-btn" href="https://wa.me/' + SUPPORT_WA + '?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">' + esc(t('help_wa')) + '</a>' +
      '<a class="ap-help-btn" href="mailto:' + SUPPORT_MAIL + '?subject=' + encodeURIComponent(ref ? 'Pedido ' + ref : 'Ayuda con la app') + '&body=' + encodeURIComponent(msg) + '">' + esc(t('help_mail')) + '</a>';
  }
  function helpBlock() { return '<div class="ap-help"><h4>' + esc(t('help_h')) + '</h4><p class="ap-meta">' + esc(t('help_p')) + '</p><div class="ap-help-row">' + helpLinks('') + '</div></div>'; }
  /* Todos los pedidos, en su propia pantalla (en «Mi cuenta» solo sale el último). */
  function viewOrders() {
    panel(t('orders_h'), '<section class="ap-orders"><div id="apOrders"><p class="ap-meta">…</p></div></section>',
      '<button type="button" class="rx-btn" data-acct="close">' + t('back_menu') + '</button>', 'account');
    loadOrders(true);
  }
  function loadOrders(all) {
    rest('GET', '/rest/v1/app_orders?select=id,ref,mode,table_name,pickup_at,status,payment_status,total_cents,refunded_cents,created_at,paid_at,app_order_items(name,qty,variant,extras)&customer_id=eq.' + encodeURIComponent((S && S.user && S.user.id) || '00000000-0000-0000-0000-000000000000') + '&payment_status=in.(paid,table,refunded)&order=created_at.desc&limit=100')
      .then(function (rows) {
        var el = document.getElementById('apOrders'); if (!el) return;
        if (!rows || !rows.length) { el.innerHTML = '<p class="ap-meta">' + esc(t('orders_none')) + '</p>' + (all ? '' : helpBlock()); return; }
        var fmt = new Intl.DateTimeFormat(L() === 'en' ? 'en-GB' : 'es-ES', { timeZone: 'Europe/Madrid', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
        el.innerHTML = (all ? rows : rows.slice(0, 1)).map(function (o) {
          var items = (o.app_order_items || []).map(function (l) { return l.qty + '× ' + esc(l.name) + (l.variant ? ' (' + esc(l.variant) + ')' : ''); }).join(', ');
          var rf = Number(o.refunded_cents || 0), st = o.payment_status === 'refunded' ? t('o_refunded') : (rf > 0 ? t('o_refunded_part') + ' ' + money(rf) : (o.payment_status === 'table' ? t('o_paytable') : (t('o_st_' + o.status) || o.status)));
          var where = o.mode === 'mesa' ? t('o_mesa') + ' ' + esc(o.table_name || '') : t('o_pick') + (o.pickup_at ? ' · ' + new Intl.DateTimeFormat(L() === 'en' ? 'en-GB' : 'es-ES', { timeZone: 'Europe/Madrid', weekday: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(o.pickup_at)) : '');
          var chip = o.payment_status === 'refunded' || rf > 0 ? ' is-ref' : (o.payment_status === 'table' ? ' is-table' : '');
          return '<div class="ap-order"><p class="ap-order-top"><b>' + esc(o.ref) + '</b><span>' + money(o.total_cents) + '</span></p><p class="ap-meta">' + esc(fmt.format(new Date(o.paid_at || o.created_at))) + ' · ' + where + '</p><p class="ap-chips"><span class="ap-chip' + chip + '">' + esc(st) + '</span></p><p class="ap-order-items">' + items + '</p><p class="ap-order-help"><span>' + esc(t('help_order')) + ':</span> ' + helpLinks(o.ref) + '</p></div>';
        }).join('') + (!all && rows.length > 1 ? '<button type="button" class="rx-more" data-acct="orders"><span>' + esc(t('orders_all')) + ' (' + rows.length + ')</span><i aria-hidden="true">→</i></button>' : '') + (all ? '' : helpBlock());
      }).catch(function () { var el = document.getElementById('apOrders'); if (el) el.innerHTML = '<p class="ap-meta">' + esc(t('orders_err')) + '</p>' + (all ? '' : helpBlock()); });
  }

  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'apPfBiz') { var bill = document.getElementById('apPfBill'); if (bill) bill.hidden = !e.target.checked; return; }
    var f = e.target; if (!f || f.id !== 'apPfFile' || !dlg.contains(f)) return;
    var file = f.files && f.files[0]; if (!file) return;
    if (!/^image\//.test(file.type) || file.size > 25 * 1024 * 1024) { msg(t('crop_err')); return; }
    cropFrom = document.getElementById('apPfName') ? 'profile' : 'account'; readDraft(); viewCrop(URL.createObjectURL(file)); f.value = '';
  });

  function afterLogin() {
    return getProfile().then(function (p) {
      if (!p || !p.name || (!p.phone && !(S && S.anon))) { if (!state.keep) draft = null; state.keep = false; viewProfile(); return; }
      state.keep = false; if (dlg.open) dlg.close(); var cb = after; after = null; paintEntry(); if (cb) cb();
    }).catch(function () { viewProfile(); });
  }

  document.addEventListener('click', function (e) {
    var pf = e.target.closest('[data-pfal]'); if (pf && dlg.contains(pf)) { readDraft(); var n = +pf.dataset.pfal, i = draft.allergies.indexOf(n); if (i === -1) draft.allergies.push(n); else draft.allergies.splice(i, 1); pf.setAttribute('aria-pressed', i === -1 ? 'true' : 'false'); return; }
    var el = e.target.closest('[data-acct]'); if (!el || el.disabled) return;
    var a = el.dataset.acct;
    if (a === 'close') { if (dlg.open) dlg.close(); after = null; }
    else if (a === 'guest') { viewGuest(); }
    else if (a === 'addmail') { readDraft(); state.keep = true; state.email = ''; state.emailStep = true; viewLogin(); }
    else if (a === 'guestback') { viewLogin(); }
    else if (a === 'emailstep') { state.emailStep = true; viewLogin(); }
    else if (a === 'loginback') { state.emailStep = false; viewLogin(); }
    else if (a === 'guestgo') { guestGo(el); }
    else if (a === 'send' || a === 'resend') {
      var em = a === 'send' ? ((document.getElementById('apAcEmail') || {}).value || '').trim().toLowerCase() : state.email;
      if (!MAIL_RE.test(em)) { msg(t('err_email')); return; }
      state.email = em; busy(el, true);
      api('/auth/v1/otp', { email: em, create_user: true, data: { app: 'roce-app' } }).then(function () { busy(el, false); if (!el.isConnected || !dlg.open) return; if (a === 'send') viewCode(); else { msg(t('sent'), true); resendTimer(); } })
        .catch(function (x) { msg(x.status === undefined ? t('err_net') : t('err_send')); busy(el, false); });
    }
    else if (a === 'other') { state.emailStep = true; viewLogin(); }
    else if (a === 'verify') {
      var c = ((document.getElementById('apAcCode') || {}).value || '').replace(/\D/g, ''); if (c.length < CODE_LEN) { msg(t('err_code')); return; } busy(el, true); msg(t('checking'), true);
      api('/auth/v1/verify', { type: 'email', email: state.email, token: c }).then(function (r) { S = fromTokens(r); store(S); busy(el, false); return afterLogin(); })
        .catch(function (x) { msg(x.status === undefined ? t('err_net') : t('err_code')); busy(el, false); if (x.status !== undefined) codeReset(); });
    }
    else if (a === 'save') {
      readDraft(); var d = draft || {};
      if (!(d.name || '').trim()) { badField('apPfName', t('err_name')); return; }
      if ((d.phone || '').replace(/\D/g, '').length < 9) { badField('apPfPhone', t('err_phone')); return; }
      busy(el, true); d.lang = L();
      var av = d.avatar, pd = {}; Object.keys(d).forEach(function (k) { if (k !== 'avatar' && k !== 'biz') pd[k] = d[k]; });
      rest('POST', '/rest/v1/rpc/app_profile_save', { p: pd })
        .then(function () { if (av === undefined || !(S && S.user && S.user.id)) return; return rest('PATCH', '/rest/v1/app_customers?id=eq.' + encodeURIComponent(S.user.id), { avatar: av || null }).catch(function () { /* la foto no impide guardar el perfil */ }); })
        .then(function () { draft = null; return getProfile(); }).then(function (r) { syncFilters(true); return r; }).then(function () { busy(el, false); if (dlg.open) dlg.close(); var cb = after; after = null; paintEntry(); pageToast(t('saved')); if (cb) cb(); })
        .catch(function (x) { var m = /phone/.test(x.message || '') ? t('err_phone') : /name/.test(x.message || '') ? t('err_name') : t('err_net'); if (/phone/.test(x.message || '')) badField('apPfPhone', m); else if (/name/.test(x.message || '')) badField('apPfName', m); else flash(m); busy(el, false); });
    }
    else if (a === 'delete') { viewDelete(); }
    else if (a === 'orders') { viewOrders(); }
    else if (a === 'account') { viewAccount(); }
    else if (a === 'delete-yes') {
      busy(el, true);
      rest('POST', '/rest/v1/rpc/app_account_delete', {}).then(function () { S = null; profile = null; draft = null; store(null); if (dlg.open) dlg.close(); paintEntry(); })
        .catch(function () { msg(t('err_net')); busy(el, false); });
    }
    else if (a === 'edit') { draft = null; viewProfile(); }
    else if (a === 'photo') { var fi = document.getElementById('apPfFile'); if (fi) fi.click(); }
    else if (a === 'photo-rm') {
      readDraft(); draft = draft || { allergies: [] };
      if (profile) { busy(el, true); saveAvatar('').then(function () { viewProfile(); flash(t('photo_saved'), true); }).catch(function (x) { busy(el, false); flash(photoErr(x)); }); }
      else { draft.avatar = ''; viewProfile(); }
    }
    else if (a === 'crop-cancel') { backFromCrop(); }
    else if (a === 'crop-ok') {
      if (!cropOut) { backFromCrop(); return; }
      var out = cropOut();
      if (profile) { busy(el, true); saveAvatar(out).then(function () { backFromCrop(); flash(t('photo_saved'), true); }).catch(function (x) { busy(el, false); flash(photoErr(x)); }); }
      else { draft = draft || { allergies: [] }; draft.avatar = out; backFromCrop(); }   // cliente sin perfil todavía: se guarda con el perfil
    }
    else if (a === 'logout') { S = null; profile = null; store(null); if (dlg.open) dlg.close(); paintEntry(); }
    else if (a === 'google') { busy(el, true); try { if (after) sessionStorage.setItem('roce_after_login', 'cart'); } catch (x) {} location.href = B.url + '/auth/v1/authorize?provider=google' + '&redirect_to=' + encodeURIComponent(location.origin + '/'); }
  });

  window.addEventListener('pageshow', function () { busy(box.querySelector('[data-acct="google"]'), false); });

  /* ── Botón de la cuenta en la cabecera ── */
  /* Foto de perfil: el cliente la guarda como imagen cuadrada pequeña (JPEG) en su perfil. Sin foto, el círculo lleva su inicial. */
  function curAvatar() { return draft && draft.avatar !== undefined ? draft.avatar : (profile && profile.avatar) || ''; }
  function avInner(src, ini) { return src ? '<img src="' + esc(src) + '" alt="">' : esc(ini); }
  function initialOf(name) { return name ? String(name).trim().charAt(0).toUpperCase() : '·'; }
  var ICON_USER = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-3.6 3.9-5.4 7.5-5.4s6.6 1.8 7.5 5.4"/></svg>';
  /* Foto de la cuenta de Google (viene dentro del propio identificador de sesión); solo se usa si no ha subido una foto suya. */
  function googlePhoto() {
    var m = (S && jwtData(S.access_token).user_metadata) || {}, u = String(m.avatar_url || m.picture || '');
    return /^https:\/\/[a-z0-9.-]+\.googleusercontent\.com\//i.test(u) ? u : '';
  }
  function paintEntry() {
    var inAcct = !!(S && !S.anon);   /* pedir sin cuenta no es tener la sesión iniciada: el icono lleva a «Inicia sesión» */
    var label = inAcct ? t('acct') + ((profile && profile.name) ? ' · ' + profile.name : '') : t('login');
    var h = document.getElementById('apHdrAcct');
    if (h) {
      var ini = inAcct && profile && profile.name ? String(profile.name).trim().charAt(0).toUpperCase() : '';
      var photo = inAcct ? ((profile && profile.avatar) || googlePhoto()) : '';
      if (!ini && inAcct && S.user && S.user.email) ini = S.user.email.charAt(0).toUpperCase();
      var plain = ini ? '<i class="ap-ini">' + esc(ini) + '</i>' : ICON_USER;
      h.innerHTML = photo ? '<i class="ap-ini has-img"><img src="' + esc(photo) + '" alt="" referrerpolicy="no-referrer"></i>' : plain;
      var im = h.querySelector('img'); if (im) im.addEventListener('error', function () { h.innerHTML = plain; h.classList.remove('has-photo'); }); h.setAttribute('aria-label', label); h.title = label; h.hidden = false; h.classList.toggle('is-in', inAcct); h.classList.toggle('has-photo', !!photo);
    }
  }
  function ensureEntry() {
    var row = document.querySelector('.cv-bar-row');
    if (row && !document.getElementById('apHdrAcct')) {
      var hb = document.createElement('button'); hb.type = 'button'; hb.id = 'apHdrAcct'; hb.className = 'ap-hdr-acct'; row.appendChild(hb); paintEntry();
      hb.addEventListener('click', function () { open(); });
    }
  }
  new MutationObserver(function () { paintEntry(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  ensureEntry();

  /* ── API pública para el resto de la app ── */
  function open() { if (S && !S.anon) { viewAccount(); getProfile().then(viewAccount).catch(function () {}); } else { after = null; state.emailStep = false; viewLogin(); } }
  function requireLogin(cb) {
    session().then(function (s) {
      if (!s) { after = cb; state.email = ''; state.emailStep = false; viewLogin(); return; }
      getProfile().then(function (p) { if (!p || !p.name || (!p.phone && !(S && S.anon))) { after = cb; draft = null; if (S && S.anon) viewGuest(); else viewProfile(); } else { paintEntry(); cb(); } }).catch(function () { after = cb; viewProfile(); });
    });
  }
  window.ROCE_ACCT = { open: open, require: requireLogin, session: session, rest: rest, loggedIn: function () { return !!S; }, allergies: function () { return (profile && profile.allergies) ? profile.allergies.slice() : []; } };
  /* Al volver de Google: si estaba pidiendo, se reabre el pedido; si faltan datos en el perfil, se piden como con el email. */
  if (back === 'ok') {
    var toCart = false; try { toCart = sessionStorage.getItem('roce_after_login') === 'cart'; sessionStorage.removeItem('roce_after_login'); } catch (e) {}
    if (toCart) after = function () { var c = document.getElementById('apCartOpen'); if (c) c.click(); };
    paintEntry(); setTimeout(function () { afterLogin(); }, 600);
  } else if (back === 'error') { state.emailStep = false; setTimeout(function () { viewLogin(); msg(t('err_google')); }, 600); }
  else if (S) getProfile().then(paintEntry).catch(function () {});
})();

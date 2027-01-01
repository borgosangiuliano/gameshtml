(function () {
  // Traccia una visita anonima (percorso pagina + referrer + un ID casuale del
  // dispositivo) su Supabase. Nessun cookie, nessun dato personale, nessun IP
  // salvato. I dati grezzi non sono leggibili pubblicamente: solo chi accede con
  // l'account proprietario nel pannello privato puo' leggerli.
  //
  // Se in questo browser e' salvata una sessione dell'account proprietario
  // (creata facendo login su pannello-nico-7f3k.html), la visita viene inviata
  // con quel login: un trigger lato database la marca automaticamente come
  // "is_owner", cosi' il proprietario si riconosce da solo, ovunque, senza
  // bisogno di marcare nulla a mano.
  var SUPABASE_URL = 'https://ifhidfemvxrzfpfksffg.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_rU-Mkj-uT6lV6vodECq4YA_doaxm7Fr';
  var SESSION_KEY = 'ghtml_owner_session';

  function getVisitorId() {
    try {
      var id = localStorage.getItem('ghtml_vid');
      if (!id) {
        id = (crypto && crypto.randomUUID) ? crypto.randomUUID() :
          'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('ghtml_vid', id);
      }
      return id;
    } catch (e) { return null; }
  }

  function readSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function saveSession(s) {
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function refreshSession(session) {
    return fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY },
      body: JSON.stringify({ refresh_token: session.refresh_token })
    }).then(function (r) { return r.json().then(function (data) { return { ok: r.ok, data: data }; }); });
  }

  // Ritorna un access_token valido del proprietario (rinnovandolo se serve),
  // oppure null se questo browser non ha una sessione (= visitatore normale).
  function getOwnerAccessToken() {
    var session = readSession();
    if (!session) return Promise.resolve(null);
    var now = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at > now + 30) {
      return Promise.resolve(session.access_token);
    }
    return refreshSession(session).then(function (res) {
      if (!res.ok || !res.data || !res.data.access_token) {
        clearSession();
        return null;
      }
      var updated = {
        access_token: res.data.access_token,
        refresh_token: res.data.refresh_token || session.refresh_token,
        expires_at: Math.floor(Date.now() / 1000) + (res.data.expires_in || 3600),
        email: session.email
      };
      saveSession(updated);
      return updated.access_token;
    }).catch(function () { return null; });
  }

  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  // Interruttore "naviga come visitatore normale": se attivo (impostato dal
  // pannello privato), le visite NON vengono registrate come proprietario anche
  // se sei ancora collegato con il tuo account.
  var pretendVisitor = false;
  try { pretendVisitor = localStorage.getItem('ghtml_pretend_visitor') === '1'; } catch (e) {}

  var tokenPromise = pretendVisitor ? Promise.resolve(null) : getOwnerAccessToken();

  tokenPromise.then(function (ownerToken) {
    try {
      fetch(SUPABASE_URL + '/rest/v1/page_views', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + (ownerToken || SUPABASE_KEY)
        },
        body: JSON.stringify({
          path: location.pathname,
          referrer: (document.referrer || '').slice(0, 300),
          visitor_id: getVisitorId(),
          tz: tz
        }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  });

  // Traccia un click sul banner pubblicitario "Lavoriamo insieme" (stesso
  // meccanismo delle visite pagina, ma su una tabella separata banner_clicks,
  // cosi' il conteggio non si mescola con le visualizzazioni di pagina).
  // Richiamata con onclick="" dal banner stesso, su tutte le pagine.
  window.ghtmlTrackBannerClick = function () {
    (pretendVisitor ? Promise.resolve(null) : getOwnerAccessToken()).then(function (ownerToken) {
      try {
        fetch(SUPABASE_URL + '/rest/v1/banner_clicks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + (ownerToken || SUPABASE_KEY)
          },
          body: JSON.stringify({
            path: location.pathname,
            visitor_id: getVisitorId(),
            tz: tz
          }),
          keepalive: true
        }).catch(function () {});
      } catch (e) {}
    });
  };
})();

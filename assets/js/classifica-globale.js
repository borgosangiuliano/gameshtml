(function(){
  var SUPABASE_URL = 'https://ifhidfemvxrzfpfksffg.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_rU-Mkj-uT6lV6vodECq4YA_doaxm7Fr';
  var _client = null;
  function client(){
    if(_client) return _client;
    if(!window.supabase){ console.warn('[classifica-globale] SDK Supabase non caricato'); return null; }
    _client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    return _client;
  }

  window.ClassificaGlobale = {
    invia: function(gameId, nome, punteggio){
      var c = client();
      if(!c) return Promise.resolve({error:'no-client'});
      nome = (nome || 'PLAYER').toString().trim().slice(0,12) || 'PLAYER';
      punteggio = Math.max(0, Math.floor(Number(punteggio) || 0));
      return c.from('punteggi').insert({game_id: gameId, player_name: nome, score: punteggio})
        .then(function(res){
          if(res.error){ console.error('[classifica-globale] errore invio:', res.error); return {error: res.error.message}; }
          return {ok:true};
        })
        .catch(function(e){ console.error('[classifica-globale]', e); return {error:String(e)}; });
    },
    top: function(gameId, limite){
      var c = client();
      if(!c) return Promise.resolve([]);
      limite = limite || 10;
      return c.from('punteggi').select('player_name,score,created_at')
        .eq('game_id', gameId).order('score', {ascending:false}).limit(limite)
        .then(function(res){
          if(res.error){ console.error('[classifica-globale] errore lettura:', res.error); return []; }
          return res.data || [];
        })
        .catch(function(e){ console.error('[classifica-globale]', e); return []; });
    },
    // Ultimi punteggi inviati su QUALSIASI gioco, dal più recente — usato dalla pagina Classifiche
    // e dalla vetrina "Sfida i Record" in home.
    recenti: function(limite){
      var c = client();
      if(!c) return Promise.resolve([]);
      limite = limite || 20;
      return c.from('punteggi').select('game_id,player_name,score,created_at')
        .order('created_at', {ascending:false}).limit(limite)
        .then(function(res){
          if(res.error){ console.error('[classifica-globale] errore lettura recenti:', res.error); return []; }
          return res.data || [];
        })
        .catch(function(e){ console.error('[classifica-globale]', e); return []; });
    },
    // Configurazione "Vetrina Home Page": quali giochi mostrare in home e in che modo
    // (fissati in posizione 1/2/3, oppure selezionati per la rotazione casuale).
    // Lettura pubblica (RLS: SELECT per tutti); la scrittura resta riservata al pannello admin.
    vetrina: function(){
      var c = client();
      if(!c) return Promise.resolve([]);
      return c.from('vetrina_giochi').select('game_id,selezionato,fissato')
        .then(function(res){
          if(res.error){ console.error('[classifica-globale] errore lettura vetrina:', res.error); return []; }
          return res.data || [];
        })
        .catch(function(e){ console.error('[classifica-globale]', e); return []; });
    }
  };
})();

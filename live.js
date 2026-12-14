/* Modo en vivo de "Escríbele tú": envía el turno al chat de la demo (URL en config.js).
   Cada turno real pasa por el chat de n8n; el simulador usa sesiones simwa_ (igual que el widget). */
window.ACUITY_LIVE_SEND = function(url, texto, sesion){
  var ctl = ('AbortController' in window) ? new AbortController() : null;
  var to = setTimeout(function(){ if(ctl) ctl.abort(); }, 30000);
  return fetch(url, { method:'POST', headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify({ message:texto, sessionId:sesion, channel:'web' }), signal: ctl ? ctl.signal : undefined, cache:'no-store' })
  .then(function(r){ clearTimeout(to); return r.text().then(function(t){ var j=null; try{ j=t?JSON.parse(t):null; }catch(e){}
    if(!r.ok){ var e=new Error('HTTP '+r.status); e.status=r.status; throw e; }
    return j && (j.output || j.response || j.text); }); });
};

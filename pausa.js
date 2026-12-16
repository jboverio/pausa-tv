// Pausa e bloqueios dentro do YouTube da TV. Feito para o navegador antigo da TV (sem recursos novos).
(function () {
  'use strict';
  if (window.__pausaTV || window.top !== window) return;
  window.__pausaTV = true;
  var VER = 45 * 60, PAUSA = 5 * 60, CHAVE = 'pausaTV', L = {"canais": ["07c6f118bada4625", "0cf8cd3bd7d85b75", "0d401f97aa9ef469", "0fe7fd01559df443", "16799abb5abd417e", "1a17394d801b0f16", "1b06ac046345d4ab", "2028c54d25814b1f", "24aaa4ff8a6e16c8", "26935162669a4857", "3054d907532ed095", "3163c1900c3b07b1", "35f5ab1766a59396", "394e98958136b50c", "3c43199b5dbcb03b", "47c4b90cb4da018a", "4a586b06b24883af", "4cb6bf5f7d1db44a", "4cff31a4af432ec1", "4fc2157c40e830bf", "5003d7e12f0989a9", "5d7ae4af703dc921", "64ab6d65bdc7dfe4", "7056420dcd086c2a", "737aabefcf9313ea", "7a234535ba008261", "7d9f5ee546ad7a45", "7e52f54708c590f5", "7f3cceaae0219e39", "81ee82a381a76ea3", "882f1a58cc58d376", "8e59e6742fa96e14", "97b6c9e2342cba95", "9dcb1aa26e611fd2", "a8a9f47c034febc2", "a971c1cc8ac1c6e7", "b16551207ed70fbe", "b99def604af29f3b", "bd41b0b22e7e1b91", "c3168e09debd8b5b", "d28c73430390da29", "d9916df42c42075f", "e3349d3c0ef5414c", "e6f95bbc2e465c60", "e8f742d185d1c5d9", "ebce351d4d9e9c01", "ec265eb94dc5d7a1", "f6a208c458583464", "fa9f98101a8d8fc8"], "ids": ["03870b3a0bcc42b7", "099048446c33b053", "4cc5404cfee0ead5", "bc90b73e049299b8", "cd1426c2be015ecc", "e67636ab7557f4d7", "f7b8187b77d622cf", "fd606c407ec47c6c"], "titulos": ["02a8fe5ee46169ee", "19c045120f59a877", "34abaca15b272f18", "3ebbd3ef4d5c84f3", "3fc4948bd7de37b6", "436ea7c5bb6d8db1", "4b718c594a39f148", "6a0098c50f3593f4", "6bc6d113a0e43e66", "717847309f362545", "75e6eeba1a795a54", "78b1df59ce8f2d21", "822533f7b73dc754", "83435a65d763fafa", "89feba2679442028", "97c4d561693742ec", "a20031ef9090a08e", "a57e517119e794d9", "cf48d5cd49974d7b", "d3367765c9518816", "d5fc988dbc7230ec", "d778e3a3ddd77fe8", "df96d0ed1bba5fbc", "f0eb4019a2249616"], "tam": [6, 7, 8, 10, 11, 12, 14, 15, 16, 18, 20, 21, 30]};
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  // SHA-256 curto (a TV antiga so tem o do navegador em paginas seguras e de forma assincrona).
  var K = [], H0 = [];
  (function () { for (var n = 2; K.length < 64; n++) { for (var d = 2, p = true; d * d <= n; d++) if (n % d === 0) { p = false; break; }
    if (p) { if (H0.length < 8) H0.push((Math.pow(n, 0.5) % 1 * 4294967296) | 0); K.push((Math.pow(n, 1 / 3) % 1 * 4294967296) | 0); } } })();
  function cod(s) {
    var b = unescape(encodeURIComponent('pausa-tv:' + s)), m = [], i, j, h = H0.slice(), n = b.length, N = ((n + 8) >> 6) * 16 + 16, w = [];
    for (i = 0; i < N; i++) m[i] = 0;
    for (i = 0; i < n; i++) m[i >> 2] |= b.charCodeAt(i) << (24 - i % 4 * 8);
    m[n >> 2] |= 128 << (24 - n % 4 * 8); m[N - 1] = n * 8;
    function r(x, k) { return (x >>> k) | (x << (32 - k)); }
    for (i = 0; i < N; i += 16) {
      var a = h.slice();
      for (j = 0; j < 64; j++) {
        w[j] = j < 16 ? m[i + j] : (w[j - 16] + w[j - 7] + (r(w[j - 15], 7) ^ r(w[j - 15], 18) ^ (w[j - 15] >>> 3)) + (r(w[j - 2], 17) ^ r(w[j - 2], 19) ^ (w[j - 2] >>> 10))) | 0;
        var t1 = (a[7] + (r(a[4], 6) ^ r(a[4], 11) ^ r(a[4], 25)) + ((a[4] & a[5]) ^ (~a[4] & a[6])) + K[j] + w[j]) | 0;
        var t2 = ((r(a[0], 2) ^ r(a[0], 13) ^ r(a[0], 22)) + ((a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]))) | 0;
        a = [(t1 + t2) | 0, a[0], a[1], a[2], (a[3] + t1) | 0, a[4], a[5], a[6]];
      }
      for (j = 0; j < 8; j++) h[j] = (h[j] + a[j]) | 0;
    }
    return ('0000000' + (h[0] >>> 0).toString(16)).slice(-8) + ('0000000' + (h[1] >>> 0).toString(16)).slice(-8);
  }
  var visto = { chave: '', r: false };
  var e = { visto: 0, ate: 0, hora: 0 };
  try { e = Object.assign(e, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (x) {}
  function gravar() { e.hora = Date.now(); try { localStorage.setItem(CHAVE, JSON.stringify(e)); } catch (x) {} }
  if (Date.now() - e.hora > PAUSA * 1000 && Date.now() > e.ate) e.visto = 0; // ficou 5 min fora: ja descansou

  var caixa, texto, relogio, aviso = 0, parado = 0, ultimo = 0, vid = '', n = 0;
  function cobrir(t, r) {
    if (!caixa) {
      caixa = document.createElement('div');
      caixa.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483647;background:#fdd6c4;color:#5a3e36;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:sans-serif;padding:6vw;box-sizing:border-box';
      texto = document.createElement('div'); texto.style.cssText = 'font-size:4vw;line-height:1.35;font-weight:700;white-space:pre-line';
      relogio = document.createElement('div'); relogio.style.cssText = 'font-size:13vw;line-height:1.2;font-weight:700';
      caixa.appendChild(texto); caixa.appendChild(relogio);
    }
    if (!caixa.parentNode) document.documentElement.appendChild(caixa);
    if (texto.textContent !== t) texto.textContent = t;
    relogio.textContent = r || '';
  }
  function descobrir() { if (caixa && caixa.parentNode) caixa.parentNode.removeChild(caixa); }
  function coberto() { return !!(caixa && caixa.parentNode); }
  function dados() {
    var p = document.getElementById('movie_player') || document.querySelector('.html5-video-player');
    try { return (p && p.getVideoData && p.getVideoData()) || {}; } catch (x) { return {}; }
  }
  function proibido(d) {
    if (!d.video_id) return false;
    var chave = d.video_id + '|' + d.author + '|' + d.title;
    if (visto.chave !== chave) { visto.chave = chave; visto.r = naLista(d); } // calcula uma vez por video
    return visto.r;
  }
  function naLista(d) {
    if (L.ids.indexOf(cod(d.video_id)) >= 0 || L.canais.indexOf(cod(norm(d.author))) >= 0) return true;
    var t = ' ' + norm(d.title).replace(/[^a-z0-9]+/g, ' ').trim();
    for (var i = 0; i < t.length; i++) if (t[i] === ' ')
      for (var j = 0; j < L.tam.length; j++)
        if (i + L.tam[j] <= t.length && L.titulos.indexOf(cod(t.substr(i, L.tam[j]))) >= 0) return true;
    return false;
  }
  function voltar() { // mesma tecla Voltar do controle
    ['keydown', 'keyup'].forEach(function (k) {
      var ev = new Event(k, { bubbles: true, cancelable: true });
      ev.keyCode = ev.which = 27; ev.key = 'Escape'; ev.deTV = true;
      (document.activeElement || document.body).dispatchEvent(ev);
    });
  }
  // Com a tela coberta, o controle nao mexe no YouTube (o botao Inicio da TV continua funcionando).
  ['keydown', 'keyup', 'keypress'].forEach(function (k) {
    window.addEventListener(k, function (ev) { if (coberto() && !ev.deTV) { ev.stopImmediatePropagation(); ev.preventDefault(); } }, true);
  });

  setInterval(function () {
    var v = document.querySelector('video'), agora = Date.now(), d = dados();
    if (agora < e.ate) { // pausa em andamento
      if (v && !v.paused) v.pause();
      var r = Math.ceil((e.ate - agora) / 1000);
      var fala = r > 200 ? 'Agora é hora de fazer uma pausa!\nA televisão vai descansar 5 minutinhos.'
        : r > 100 ? 'Levante, estique os braços\ne beba um pouco de água.' : 'Que tal desenhar, montar\nou brincar um pouco?';
      cobrir(fala, Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2));
      return;
    }
    if (e.ate) { e.ate = 0; e.visto = 0; gravar(); descobrir(); if (v) v.play(); return; }
    if (aviso) { if (v && !v.paused) v.pause(); if (--aviso === 0) { descobrir(); voltar(); } return; }
    if (d.video_id !== vid) { vid = d.video_id; ultimo = 0; }
    var tocando = v && !v.paused && !v.ended && v.readyState > 2;
    if (tocando) {
      var curto = /shorts/i.test(location.href) || (v.videoHeight > v.videoWidth && v.duration < 185);
      if (curto || proibido(d)) {
        v.pause(); aviso = 7;
        cobrir(curto ? 'Aqui em casa a gente\nassiste vídeos inteiros.' : 'Esse vídeo não está liberado\naqui em casa. Escolha outro!');
        return;
      }
      if (v.playbackRate !== 1) v.playbackRate = 1;
      if (ultimo > 3 && v.currentTime > ultimo + 8 && !document.querySelector('.ad-showing')) v.currentTime = ultimo; // sem avancar
      else ultimo = Math.max(ultimo, v.currentTime);
      e.visto++; parado = 0;
      if (e.visto >= VER) { e.ate = agora + PAUSA * 1000; gravar(); return; }
    } else if (++parado === PAUSA) e.visto = 0;
    if (++n % 10 === 0) gravar();
  }, 1000);
})();

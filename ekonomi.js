// Puzzle Gambar <-> TumbuhTahu Core: koin dari menyelesaikan gambar; gambar tambahan dibuka lewat Garasi.
// Dimuat SEBELUM app.js. Core gagal dimuat -> game tetap jalan dengan gambar gratis. Progres lama (pz-*) tidak disentuh.
(function () {
  'use strict';
  var GAME = 'puzzle', FREE = ['kucing', 'mobil', 'rumah', 'ikan'], ALL = ['kucing', 'mobil', 'rumah', 'ikan', 'roket', 'bianglala', 'perahu', 'kereta', 'kupu'];
  function token() { try { var s = JSON.parse(localStorage.getItem('rm-session') || 'null'); return s && s.access_token && s.expires_at - 30 > Date.now() / 1000 ? s.access_token : null; } catch (_) { return null; } }
  var TT = null;
  try { if (window.TumbuhTahu) TT = window.TumbuhTahu.createDefault({ apiBase: window.TT_API || '', devMode: !!window.TT_DEV, getAuthToken: token,
    onOpenAccount: function () { location.assign('/masuk/?next=' + encodeURIComponent(location.pathname)); } }); } catch (e) { console.warn('[puzzle] Core gagal', e); }
  // Pemain lama: gambar yang sudah selesai / sedang dipakai tidak boleh terkunci (sinkron, sebelum app.js jalan)
  if (TT) { try {
    var done = JSON.parse(localStorage.getItem('pz-done') || '[]'), cur = JSON.parse(localStorage.getItem('pz-cur') || '0'), gift = [];
    done.forEach(function (id) { if (ALL.indexOf(id) >= 0 && FREE.indexOf(id) < 0) gift.push(GAME + '_' + id); });
    var cid = ALL[cur]; if (cid && FREE.indexOf(cid) < 0) gift.push(GAME + '_' + cid);
    if (gift.length) TT.profile.mergeEntitlements(gift, 'gift');
  } catch (_) {} }
  function owns(id) { return TT ? TT.owns(GAME + '_' + id) : FREE.indexOf(id) >= 0; }
  function open() { if (!TT) return; TT.openGarage(GAME, { title: 'Garasi Gambar', icon: '🧩', onEquip: function (it) { var id = it.id.slice(GAME.length + 1), i = ALL.indexOf(id); if (i >= 0) { var b = document.querySelector('#picGrid .pcard[data-i="' + i + '"]'); if (b) b.click(); } }, onClose: function () { if (window.PzEco) PzEco.mark(); } }); }
  function mark(PICS) { var g = document.getElementById('picGrid'); if (!g) return; for (var i = 0; i < g.children.length; i++) g.children[i].classList.toggle('ttLock', !owns(ALL[i])); var n = document.getElementById('coinN'); if (n && TT) n.textContent = TT.coins(); }
  window.PzEco = { TT: TT, owns: owns, open: open, mark: mark, coins: function () { return TT ? TT.coins() : 0; },
    nextOwned: function (cur, PICS) { for (var k = 1; k <= PICS.length; k++) { var j = (cur + k) % PICS.length; if (owns(PICS[j].id)) return j; } return cur; },
    solved: function (id, n) { if (TT) TT.reward(GAME, 'gambar_selesai', 'puzzle:' + id + ':' + (n || 0)); } };
  function init() {
    var bar = document.getElementById('topbar');
    if (TT && bar) { var k = document.createElement('button'); k.id = 'btnKoin'; k.className = 'chip'; k.type = 'button'; k.title = 'Garasi dan koin'; k.innerHTML = '<span>🪙 <b id="coinN">0</b></span>'; k.addEventListener('click', open); var h = bar.querySelector('a.chip'); h ? h.after(k) : bar.prepend(k); }
    if (TT) { ['coins', 'owned', 'equip'].forEach(function (e) { TT.on(e, mark); }); TT.init().catch(function () {}); }
    mark();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();

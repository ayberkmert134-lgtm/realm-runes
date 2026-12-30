/* Realm & Runes — araştırma ağacı ekranı */
(function () {
window.TechUI = { bind(u) {
  const { S, A, G, E, open, draw, toast, im, f, $, cs, left, prog, snd } = u, X = E.tech, T = X.T, sh = () => u.sheet(), RH = 106, KEY = ['ber', 'sav', 'kal'];
  const H = 6 * RH + 2, py = t => t.r * RH + 40;
  const lvv = () => E.lv(u.live(), 'acad');
  const bIx = t => Math.max(0, KEY.indexOf(t));
  const pick = (b, L) => { const q = G.techQ(); if (q && (T[q.i].b === b || T[q.i].b === 3)) return q.i; const ac = lvv(), v = u.live(), N = T.map((t, i) => i).filter(i => T[i].b === b && L[i] < X.max(i)), ok = N.filter(i => !X.need(i, L[i] + 1, L, ac).length); return ok.find(i => E.can(v, X.cost(i, L[i] + 1))) ?? ok[0] ?? N[0] ?? 24; };
  function tree(b, L, sel) {
    const q = G.techQ(), ac = lvv(), ix = T.map((t, i) => i).filter(i => T[i].b === b || T[i].b === 3), v = u.live(); let ln = '';
    ix.forEach(i => (T[i].p || []).forEach(p => { if (T[p].b !== b) return; const a = T[p], c = T[i], y0 = py(a), y1 = py(c), on = L[p] >= X.par(i), d = `M${a.x} ${y0}C${a.x} ${y0 + 62} ${c.x} ${y1 - 62} ${c.x} ${y1}`; ln += `<path d="${d}" class="bg"/><path d="${d}" class="${on ? 'on' : L[p] ? 'pt' : ''}"/>${on && L[i] < X.max(i) ? `<path d="${d}" class="fl"/>` : ''}`; }));
    return `<div class="tt b${b}" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${ln}</svg>${ix.map(i => { const t = T[i], l = L[i], m = X.max(i), nd = l < m ? X.need(i, l + 1, L, ac) : [], bz = q && q.i === i, rd = !q && l < m && !nd.length && E.can(v, X.cost(i, l + 1)), c = l >= m ? 'mx' : bz ? 'bz' : nd.length && !l ? 'lk' : rd ? 'rd' : ''; return `<button class="tn ${c} ${sel === i ? 'sel' : ''} ${t.age || t.m ? 'ag' : ''}" style="left:${t.x}%;top:${t.r * RH + 4}px" data-a="tsel:${i}" aria-pressed="${sel === i}" aria-label="${t.n}, level ${l} / ${m}"><i><img src="art/t${i}.webp" alt="">${c === 'lk' ? '<svg class="lo" viewBox="0 0 24 24"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>' : ''}</i><u>${l}/${m}</u><b>${t.n}</b></button>`; }).join('')}</div>`;
  }
  function card(i, L) {
    const t = T[i], l = L[i], m = X.max(i), q = G.techQ(), v = u.live(), ac = lvv(); let h = `<div class="td b${t.b}"><img src="art/t${i}.webp" alt=""><div class="g"><b>${t.n}</b> <span class="tag ${l >= m ? 'g' : ''}">${l}/${m}</span><p>${t.t}</p><p class="ef">${t.d}: <b>${X.txt(i, l)}</b>${l < m ? ` <span>→</span> <b class="up">${X.txt(i, l + 1)}</b>` : ''}</p></div>`;
    if (l >= m) h += "<div class=\"w\"><span class=\"tag g\">Completed</span></div>";
    else if (q && q.i === i) { const g = E.goldFor(q.e - Date.now()); h += `<div class="w">${prog(q.b, q.e)}<div class="rw"><span class="g">Left ${left(q.e)}</span><button class="bt alt s" data-a="trush">Finish for ${f(g)} gold</button></div></div>`; }
    else { const nd = X.need(i, l + 1, L, ac), c = X.cost(i, l + 1), cp = E.caps(v), sm = c.some((x, k) => x > cp[k]); h += `<div class="w">${cs(c, X.time(i, l + 1, ac))}${nd.length ? `<span class="tag r">Required: ${nd.join(', ')}</span>` : sm ? "<span class=\"tag r\">Your storage is too small for this cost</span>" : `<button class="bt ${q || !E.can(v, c) ? 'dim' : ''}" data-need="${c.join()}" data-a="tgo:${i}">${q ? "Another research is running" : l ? `Research level ${l + 1}` : "Research"}</button>`}</div>`; }
    return h + '</div>';
  }
  S.tech = { full: 1, title: () => "Research Tree", tabs: () => ({ ber: "Plenty", sav: "War", kal: "Castle", ask: "Troops" }), html(_, t) {
    if (t === 'ask') return u.acadCards(); const b = bIx(t), L = G.techs(), d = sh().d; if (d.tb !== b) { d.tb = b; d.n = pick(b, L); } const ac = lvv(), q = G.techQ();
    const top = !ac ? "<div class=\"li\"><img src=\"art/x_arastir.webp\" alt=\"\"><div class=\"g\">To start researching, first build the <b>Academy</b>.</div><button class=\"bt s\" data-a=\"b:acad\">Academy</button></div>" : q && T[q.i].b !== b && T[q.i].b !== 3 ? `<button class="li tq" data-a="tjump:${q.i}"><img src="art/t${q.i}.webp" alt=""><div class="g"><b>${T[q.i].n} ${q.l}</b>${prog(q.b, q.e)}</div>${left(q.e)}</button>` : '';
    return `<div class="tw">${top}<p class="m tp">Academy ${ac} · Total <b>${X.sum(L)}</b> / ${T.reduce((s, _, i) => s + X.max(i), 0)} levels. Discoveries count in all your villages.</p>${tree(b, L, d.n)}${card(d.n, L)}</div>`;
  } };
  A.tsel = i => { sh().d.n = +i; draw(); }; A.tgo = i => { if (G.techStart(+i)) { snd('scroll'); draw(); } }; A.trush = () => { if (G.techRush()) draw(); };
  A.tjump = i => { const s = sh(); s.tab = KEY[T[+i].b]; s.d.tb = T[+i].b; s.d.n = +i; draw(true); };
  G.techDone = (i, l) => { const t = T[i]; toast(`${t.n}${X.max(i) > 1 ? ' ' + l : ''} completed. ${t.d}: ${X.txt(i, l)}`, 'ok', 5000); setTimeout(() => snd(t.age || t.m ? 'victory' : 'horn'), 250); const s = sh(); if (s && s.name === 'tech') draw(); };
  TechUI.dot = () => G.techReady && G.techReady(u.live()) ? '!' : '';
  TechUI.row = () => { const q = G.techQ(); return q ? `<button class="rb" data-a="open:tech">${im('t' + q.i)}<span>${T[q.i].n} ${q.l}</span>${left(q.e)}${prog(q.b, q.e)}</button>` : ''; };
} };
})();

// Idioma: ?lang= na URL, depois a escolha salva (a mesma da página inicial), depois o navegador.
const raiz = document.documentElement;
const META = JSON.parse(document.getElementById('meta-idiomas').textContent);
const L = (pt, en) => (raiz.lang === 'en' ? en : pt);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const nf = (v, d = 0) => v.toLocaleString(raiz.lang === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const redesenhar = [];
function aplicarIdioma(id) {
  raiz.lang = id === 'en' ? 'en' : 'pt-BR';
  document.title = META[id].titulo;
  $('meta[name="description"]').content = META[id].descricao;
  for (const b of $$('.idiomas button')) b.setAttribute('aria-pressed', String(b.dataset.lang === id));
  for (const el of $$('[data-en]')) {
    const attr = el.dataset.attr || 'alt';
    if (el.dataset.pt === undefined) el.dataset.pt = el.getAttribute(attr);
    el.setAttribute(attr, id === 'en' ? el.dataset.en : el.dataset.pt);
  }
  redesenhar.forEach((f) => f());
}
let salvo = null;
try { salvo = localStorage.getItem('idioma'); } catch (e) { /* armazenamento bloqueado */ }
const daUrl = new URLSearchParams(location.search).get('lang');
const inicial = [daUrl, salvo].find((x) => x === 'pt' || x === 'en') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
for (const b of $$('.idiomas button')) b.addEventListener('click', () => {
  aplicarIdioma(b.dataset.lang);
  try { localStorage.setItem('idioma', b.dataset.lang); } catch (e) { /* ignora */ }
  const u = new URL(location.href);
  if (u.searchParams.has('lang')) { u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u); }
});
const pouco = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Exemplo fictício: a compra analisada vem por caixa, as comparáveis por resma.
const COMPRAS = [
  { pt: 'Órgão A', en: 'Agency A', caixa: true, valor: 260 },
  { pt: 'Órgão B', en: 'Agency B', valor: 24.2 },
  { pt: 'Órgão C', en: 'Agency C', valor: 25 },
  { pt: 'Órgão D', en: 'Agency D', valor: 25.6 },
  { pt: 'Órgão E', en: 'Agency E', valor: 17.9, semSpec: true },
];
const r1 = $('#r1'), r2 = $('#r2');
const mediana = (v) => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const real = (v) => 'R$\u00a0' + nf(v, 2);
function desenhar() {
  const unid = r1.getAttribute('aria-pressed') === 'true', spec = r2.getAttribute('aria-pressed') === 'true';
  const ref = mediana(COMPRAS.filter((c) => !c.caixa && !(spec && c.semSpec)).map((c) => c.valor));
  const preco = unid ? 26 : 260, dif = (preco / ref - 1) * 100;
  $('#linhas').innerHTML = COMPRAS.map((c) => {
    const reg = c.caixa ? L('caixa com 10 resmas', 'box of 10 reams') : L('resma', 'ream');
    const obs = c.semSpec ? '<small>' + (spec ? L('fora da conta: gramatura não informada', 'left out: paper weight not stated') : L('gramatura não informada', 'paper weight not stated')) + '</small>' : '';
    const val = c.caixa ? (unid ? real(26) + '<small>' + real(260) + ' ÷ 10</small>' : '<span class="tarja" role="img" aria-label="' + L('ainda não calculado', 'not calculated yet') + '"></span>') : real(c.valor);
    return '<tr class="' + (c.caixa ? 'analisada' : c.semSpec && spec ? 'fora' : '') + '"><td>' + L(c.pt, c.en) + '</td><td>' + reg + ', ' + real(c.valor) + obs + '</td><td>' + val + '</td></tr>';
  }).join('') + '<tr class="ref"><td colspan="2">' + L('Referência (mediana)', 'Reference (median)') + '</td><td>' + real(ref) + '</td></tr>';
  const d = nf(Math.abs(dif), dif > 100 ? 0 : 1) + '%';
  $('#ver').textContent = !unid
    ? L(`Sem ajustar a unidade, a compra parece ${d} acima da referência.`, `Without adjusting the unit, the purchase looks ${d} above the reference.`)
    : !spec
      ? L(`A diferença cai para ${d}. Mas a referência ainda inclui um papel sem gramatura.`, `The gap drops to ${d}. But the reference still includes a paper with no stated weight.`)
      : L(`Com a comparação justa, sobram ${d}. É pouco, e a compra não precisa de revisão.`, `With a fair comparison, ${d} is left. That is small, and the purchase needs no review.`);
}
for (const r of [r1, r2]) r.addEventListener('click', () => { r.setAttribute('aria-pressed', String(r.getAttribute('aria-pressed') !== 'true')); desenhar(); });
redesenhar.push(desenhar);
// A faixa de olhos anda devagar e pode ser parada.
$('#pausa').addEventListener('click', (e) => {
  const parada = $('.tira').classList.toggle('parada');
  e.currentTarget.setAttribute('aria-pressed', String(parada));
});

aplicarIdioma(inicial);

/* IA & PME, Printemps numérique
   Logique d’affichage et outils interactifs. Les textes sont dans contenu.js.
   Navigation par ancre (#page/sous-page), compatible avec GitHub Pages. */
(function () {
'use strict';

const C = window.IA_PME_CONTENU;
const { refs, cases, dims, stages, grid, reflexes, steps, commitments, templates } = C;

const app = document.getElementById('app');
const live = document.getElementById('live');
const STORE = 'pn.ia-pme.v2';
const OLD_STORE = 'pn.ia-pme.v1';
const NQ = dims.length * 4;

/* ---------- Utilitaires ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 1) => Number(v).toLocaleString('fr-CA', { maximumFractionDigits: d });
const money = v => Number(v).toLocaleString('fr-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 });
const pad = n => String(n).padStart(2, '0');
const link = (route, label, cls = 'text-link') => `<a href="#${route}" class="${cls}">${label}</a>`;
const btnLink = (route, label, kind = '') => `<a href="#${route}" class="btn ${kind}">${label}</a>`;

/* ---------- État et sauvegarde locale ---------- */
const defaultCalc = { before: '30', prep: '10', review: '8', volume: '20', rate: '35', cost: '60' };
const defaultPlan = { caseId: '', task: '', owner: '', tool: '', data: '', goal: '', stop: '', due: '', team: '', quality: '', notes: '', decision: '', serious: 'non', tested: '', accepted: '', actual: false };
const freshCheck = () => grid.map(() => ({ state: '', note: '' }));
let model = { answers: Array(NQ).fill(null), plan: { ...defaultPlan }, check: freshCheck(), calc: { ...defaultCalc }, road: {}, diagStep: 0, history: [] };
let notice = '';

function restore(saved, fromV1) {
  if (!saved || typeof saved !== 'object') return;
  if (!fromV1 && Array.isArray(saved.answers) && saved.answers.length === NQ)
    model.answers = saved.answers.map(n => (Number.isInteger(n) && n >= 0 && n <= 5 ? n : null));
  if (saved.plan) model.plan = Object.assign({}, defaultPlan, saved.plan);
  if (saved.calc) model.calc = Object.assign({}, defaultCalc, saved.calc);
  if (Array.isArray(saved.check) && saved.check.length === grid.length)
    model.check = saved.check.map(e => ({ state: ['Oui', 'À clarifier', 'Sans objet'].includes(e?.state) ? e.state : '', note: String(e?.note || '') }));
  if (saved.road && typeof saved.road === 'object') model.road = saved.road;
  if (!fromV1 && Number.isInteger(saved.diagStep)) model.diagStep = Math.max(0, Math.min(dims.length - 1, saved.diagStep));
  if (!fromV1 && Array.isArray(saved.history)) model.history = saved.history.slice(-12);
}
try {
  const v2 = JSON.parse(localStorage.getItem(STORE) || 'null');
  if (v2) restore(v2, false);
  else {
    const v1 = JSON.parse(localStorage.getItem(OLD_STORE) || 'null');
    if (v1) {
      restore(v1, true);
      if (Array.isArray(v1.answers) && v1.answers.some(a => a !== null))
        notice = 'L’autodiagnostic a été revu. Votre fiche d’essai est conservée, mais les anciennes réponses au diagnostic ne s’appliquent plus.';
    }
  }
} catch { notice = 'La sauvegarde locale est indisponible. Téléchargez votre plan avant de quitter.'; }

function showNotice(msg) {
  const el = document.getElementById('storage-note');
  el.textContent = msg; el.hidden = !msg;
}
showNotice(notice);
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(model)); }
  catch { showNotice('La sauvegarde locale est indisponible. Téléchargez votre plan avant de quitter.'); }
}

/* ---------- Gabarits partagés ---------- */
function ref(id, withDesc = true) {
  const r = refs[id]; if (!r) return '';
  return `<div class="ref"><span class="ref-org">${esc(r[0])}</span><a href="${esc(r[2])}" target="_blank" rel="noopener">${esc(r[1])}</a>${withDesc ? `<p>${esc(r[3])}</p>` : ''}</div>`;
}

const STEP_OF = { comprendre: 0, diagnostic: 1, cas: 2, charte: 3, essai: 4, ressources: 5 };
function pageHead(page, title, lede) {
  const i = STEP_OF[page];
  const trail = i === undefined ? '' : `<ol class="trail" aria-label="Parcours en six étapes">${C.parcours.map((p, k) =>
    `<li class="${k === i ? 'is-here' : ''}"${k === i ? ' aria-current="step"' : ''}><a href="#${p[2]}"><span class="trail-n">${k + 1}</span><span class="trail-t">${esc(p[0])}</span></a></li>`).join('')}</ol>`;
  return `<header class="page-head"><div class="wrap">${trail}<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div></header>`;
}
const details = (summary, body, open = false) => `<details class="disclose"${open ? ' open' : ''}><summary>${summary}</summary><div class="disclose-body">${body}</div></details>`;

function templateBlock(k, open = false) {
  const t = templates[k];
  return details(esc(t[0]), `<p>${esc(t[1])}</p><pre class="tpl">${esc(t[2])}</pre><button type="button" class="btn small ghost" data-template="${k}">Télécharger le modèle (.txt)</button>`, open);
}
const sectorTone = i => ['t-teal', 't-orange', 't-amber'][i % 3];
function caseTile(c) {
  const i = cases.indexOf(c);
  return `<a class="case-tile ${sectorTone(i)}" href="#cas/${c.id}"><span class="case-sector">${esc(c.sector)}</span><span class="case-title">${esc(c.title)}</span><span class="case-problem">${esc(c.problem)}</span><span class="case-go">Ouvrir la fiche</span></a>`;
}

/* ---------- Calculateur du gain réel ---------- */
function gainBars(before, prep, review, opts = {}) {
  const max = Math.max(before, prep + review, 1);
  const w = v => (v / max * 100).toFixed(2) + '%';
  const net = before - prep - review;
  return `<div class="bars" aria-hidden="true">
    <div class="bar-row"><span class="bar-label">Sans IA</span><div class="bar-track"><span class="seg seg-before" style="width:${w(before)}"></span></div><span class="bar-val">${nf(before)} min</span></div>
    <div class="bar-row"><span class="bar-label">Avec IA</span><div class="bar-track"><span class="seg seg-prep" style="width:${w(prep)}"></span><span class="seg seg-review" style="width:${w(review)}"></span>${net > 0 ? `<span class="seg seg-gain" style="width:${w(net)}"></span>` : ''}</div><span class="bar-val">${nf(prep + review)} min</span></div>
  </div>${opts.legend === false ? '' : `<ul class="legend"><li><i class="k-prep"></i>Préparer et générer</li><li><i class="k-review"></i>Relire et corriger</li>${net > 0 ? '<li><i class="k-gain"></i>Temps libéré</li>' : ''}</ul>`}`;
}
const hero = { before: 30, prep: 10, review: 8, volume: 20 };
function heroResult() {
  const net = hero.before - hero.prep - hero.review;
  const month = net * hero.volume / 60;
  const pct = hero.before ? Math.round(net / hero.before * 100) : 0;
  if (net <= 0) return `<p class="gain-big gain-neg"><strong>${nf(Math.abs(net))}&nbsp;min</strong> de plus par demande</p><p class="gain-note">Avec ces chiffres, la vérification efface le gain. L’essai devrait s’arrêter ou changer de tâche.</p>`;
  return `<p class="gain-big"><strong>${nf(net)}&nbsp;min</strong> libérées par demande</p><p class="gain-note">Soit ${pct}&nbsp;% du temps et environ ${nf(month, 1)}&nbsp;h par mois pour ${hero.volume} demandes, à qualité au moins équivalente.</p>`;
}
function heroCalc() {
  const slider = (k, label, min, max) => `<label class="slider"><span class="slider-top"><span>${label}</span><output id="o-${k}">${hero[k]}${k === 'volume' ? '' : ' min'}</output></span><input type="range" min="${min}" max="${max}" step="1" value="${hero[k]}" data-hero="${k}"></label>`;
  return `<div class="instrument" aria-labelledby="calc-title">
    <h2 id="calc-title" class="instrument-title">Répondre à une demande client</h2>
    <p class="instrument-sub">L’exemple de la Charte. Glissez pour essayer vos chiffres.</p>
    <div id="hero-bars">${gainBars(hero.before, hero.prep, hero.review)}</div>
    <div id="hero-result" aria-live="polite">${heroResult()}</div>
    <div class="sliders">
      ${slider('before', 'Sans IA, temps total', 5, 90)}
      ${slider('prep', 'Avec IA, préparer et générer', 1, 60)}
      ${slider('review', 'Avec IA, relire et corriger', 0, 60)}
      ${slider('volume', 'Demandes par mois', 1, 200)}
    </div>
  </div>`;
}
function refreshHero() {
  document.getElementById('hero-bars').innerHTML = gainBars(hero.before, hero.prep, hero.review);
  document.getElementById('hero-result').innerHTML = heroResult();
  for (const k in hero) { const o = document.getElementById('o-' + k); if (o) o.textContent = hero[k] + (k === 'volume' ? '' : ' min'); }
}

/* ---------- Accueil ---------- */
function home() {
  return `<section class="hero">
    <div class="rings" aria-hidden="true"></div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">La Charte IA &amp; PME, en pratique</p>
        <h1>Le vrai gain de l’IA se mesure après la vérification.</h1>
        <p class="hero-lede">Partez d’une tâche que votre équipe connaît bien. Testez-la à petite échelle, avec une personne qui vérifie. Gardez ce qui fait vraiment gagner du temps.</p>
        <div class="actions">${btnLink('cas', 'Trouver une tâche à essayer', 'primary')}${btnLink('diagnostic', 'Faire l’autodiagnostic', 'on-dark')}</div>
      </div>
      ${heroCalc()}
    </div>
  </section>

  <section class="band-parcours">
    <div class="wrap">
      <div class="sec-head"><h2>Six étapes, une entrée à votre mesure</h2><p>Commencez par une question, un diagnostic, un cas de votre secteur ou une demande d’accompagnement.</p></div>
      <ol class="parcours">${C.parcours.map((p, i) => `<li><a href="#${p[2]}"><span class="p-n">${i + 1}</span><span class="p-t">${esc(p[0])}</span><span class="p-q">${esc(p[1])}</span></a></li>`).join('')}</ol>
    </div>
  </section>

  <section class="wrap sec">
    <div class="sec-head"><h2>Ce que les répondants au sondage nous ont dit</h2><p>Sondage de la Charte, 126 réponses du 3 mai au 26 août 2026. Choix multiples : les pourcentages ne s’additionnent pas.</p></div>
    <div class="stats">${C.stats.map(s => `<article class="stat"><p class="stat-n">${s.value}<span>&nbsp;%</span></p><p class="stat-l">${esc(s.label)}</p><p class="stat-a">${esc(s.answer)}</p>${link(s.route, esc(s.cta))}</article>`).join('')}</div>
  </section>

  <section class="wrap sec">
    <div class="sec-head row"><h2>Quel travail voulez-vous alléger&nbsp;?</h2>${link('cas', 'Voir les huit secteurs')}</div>
    <div class="case-grid">${cases.slice(0, 3).map(caseTile).join('')}</div>
  </section>

  <section class="wrap sec split">
    <article class="feature dark">
      <h2>Un agent IA peut agir. Qui donne le feu vert&nbsp;?</h2>
      <p>Un assistant propose un texte. Un agent enchaîne des étapes et utilise vos logiciels. Voyez où placer l’approbation humaine, sur trois demandes fictives.</p>
      <div class="actions">${btnLink('agents', 'Ouvrir la simulation', 'primary')}</div>
    </article>
    <article class="feature">
      <img src="charte-couverture.webp" alt="" width="812" height="1050" class="feature-cover">
      <div>
        <h2>La Charte reste le point d’ancrage</h2>
        <p>Cinq réflexes, six étapes et une grille de 14 vérifications, à remplir pour chaque nouvel usage.</p>
        <div class="actions">${btnLink('charte', 'Parcourir la Charte', 'ghost')}</div>
      </div>
    </article>
  </section>`;
}

/* ---------- 1. Comprendre ---------- */
function comprendre() {
  return pageHead('comprendre', 'Comprendre ce que l’IA peut faire pour vous', 'Pas besoin de devenir spécialiste. Il suffit de savoir quelle famille d’outils correspond à votre tâche, ce qu’elle fait mal et quelles données lui confier.') +
  `<div class="wrap page-body">
    <section class="sec-first">
      <h2>Cinq familles d’outils</h2>
      <div class="families">${C.families.map(f => `<article class="family${f[0].startsWith('Agent') ? ' is-agent' : ''}"><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p><dl><dt>Exemple d’essai</dt><dd>${esc(f[2])}</dd><dt>À surveiller</dt><dd>${esc(f[3])}</dd></dl>${f[0].startsWith('Agent') ? link('agents', 'Encadrer un agent') : ''}</article>`).join('')}</div>
    </section>

    <section class="sec" id="donnees">
      <div class="sec-head"><h2>Quelles données confier à l’IA&nbsp;?</h2><p>La confidentialité est le premier risque cité au sondage. Classez vos informations avant de choisir un outil.</p></div>
      <ol class="data-scale">${C.dataLevels.map(d => `<li class="lvl-${d[2]}"><strong>${esc(d[0])}</strong><span>${esc(d[1])}</span></li>`).join('')}</ol>
      <p class="fine">Retirer un nom ne suffit pas toujours à empêcher l’identification d’une personne. Pour un projet qui touche des renseignements personnels, associez la personne responsable dès le départ.</p>
      ${ref('cai', false)}
    </section>

    <section class="sec">
      <h2>Idées reçues</h2>
      <div class="myths">${C.myths.map(m => `<div class="myth"><p class="myth-q">${esc(m[0])}</p><p class="myth-a">${esc(m[1])}</p></div>`).join('')}</div>
    </section>

    <section class="sec">
      <h2>Petit lexique</h2>
      <dl class="lexicon">${C.lexicon.map(l => `<div><dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd></div>`).join('')}</dl>
    </section>

    <section class="sec next-step">
      <p>Prochaine étape du parcours</p>
      <h2>Faites le point sur vos pratiques en huit dimensions.</h2>
      ${btnLink('diagnostic', 'Commencer l’autodiagnostic', 'primary')}
    </section>
  </div>`;
}

/* ---------- 2. Autodiagnostic ---------- */
const LEVELS = [[32, 'Débutant'], [64, 'Émergent'], [96, 'En progression'], [128, 'Avancé'], [160, 'Leader']];
const answered = () => model.answers.filter(a => a !== null).length;
const answeredIn = i => model.answers.slice(i * 4, i * 4 + 4).filter(a => a !== null).length;
const demoAnswers = [3, 3, 2, 2, 2, 1, 3, 1, 2, 3, 2, 1, 3, 3, 2, 2, 2, 2, 3, 2, 3, 2, 1, 2, 2, 2, 3, 3, 2, 1, 2, 1];
function scores(a) {
  const ordered = dims.map((d, i) => ({ i, name: d.name, short: d.short, val: a.slice(i * 4, i * 4 + 4).reduce((t, n) => t + (n ?? 0), 0) }));
  const total = ordered.reduce((t, o) => t + o.val, 0);
  const low = [...ordered].sort((x, y) => x.val - y.val || x.i - y.i).slice(0, 2);
  const high = [...ordered].sort((x, y) => y.val - x.val || x.i - y.i).slice(0, 2);
  return { ordered, total, level: LEVELS.find(l => total <= l[0])[1], low, high };
}
const actionFor = t => (t.val < 16 ? dims[t.i].start : dims[t.i].next);
const toolRoute = k => (k === 'bilan' ? 'essai/bilan' : 'ressources/outils');

function radar(s) {
  const n = dims.length, cx = 170, cy = 170, R = 118;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const ring = f => dims.map((_, i) => pt(i, R * f).join(',')).join(' ');
  const shape = s.ordered.map(o => pt(o.i, R * o.val / 20).join(',')).join(' ');
  const labels = s.ordered.map(o => {
    const [x, y] = pt(o.i, R + 26);
    const anchor = Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle"><tspan>${esc(o.short)}</tspan><tspan x="${x.toFixed(1)}" dy="15" class="r-val">${o.val}/20</tspan></text>`;
  }).join('');
  return `<svg class="radar" viewBox="-40 0 420 350" role="img" aria-label="Radar des huit dimensions">
    ${[0.25, 0.5, 0.75, 1].map(f => `<polygon points="${ring(f)}" class="r-ring"/>`).join('')}
    ${dims.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="r-axis"/>`; }).join('')}
    <polygon points="${shape}" class="r-shape"/>
    ${s.ordered.map(o => { const [x, y] = pt(o.i, R * o.val / 20); return `<circle cx="${x}" cy="${y}" r="3.5" class="r-dot"/>`; }).join('')}
    ${labels}
  </svg>`;
}
function diagResult(a, demo) {
  const s = scores(a);
  return `<div class="result-grid">
    <section class="panel result-main">
      <p class="tag-line">${demo ? 'Exemple fictif, aucune réponse enregistrée' : 'Votre portrait autoévalué'}</p>
      <div class="score-row"><p class="score"><strong>${s.total}</strong>/160</p><p class="level">${s.level}</p></div>
      ${radar(s)}
      <table class="score-table"><caption class="visually-hidden">Score par dimension</caption><tbody>${s.ordered.map(o => `<tr><th scope="row">${esc(o.name)}</th><td><span class="meter"><b style="width:${o.val * 5}%"></b></span></td><td>${o.val}/20</td></tr>`).join('')}</tbody></table>
    </section>
    <section class="panel">
      <h2>Par quoi commencer&nbsp;?</h2>
      <p class="fine">Les deux dimensions les plus basses déterminent les suggestions. Une situation urgente peut passer avant.</p>
      ${s.low.map(t => `<div class="priority"><h3>${esc(t.name)} <span>${t.val}/20</span></h3><p>${esc(actionFor(t))}</p>${link(toolRoute(dims[t.i].tool), 'Ouvrir l’outil associé')}</div>`).join('')}
      <p class="strengths"><strong>Pratiques les mieux établies&nbsp;:</strong> ${s.high[0].val === 0 ? 'aucune pratique amorcée pour le moment.' : s.high.filter(o => o.val > 0).map(o => `${esc(o.name)} (${o.val}/20)`).join(' et ') + '.'}</p>
      <div class="actions">${demo ? btnLink('diagnostic', 'Commencer mon autodiagnostic', 'primary') : btnLink('essai/route', 'Voir mon plan sur 12 mois', 'primary') + '<button type="button" class="btn ghost" data-snapshot>Garder ce portrait daté</button>'}</div>
      ${!demo && model.history.length ? `<h3 class="hist-title">Portraits datés</h3><ul class="history">${model.history.map(h => `<li>${esc(h.date)} : ${esc(h.total)}/160, ${esc(h.level)}</li>`).join('')}</ul>` : ''}
    </section>
  </div>`;
}
function scaleNote() {
  return `<p>Quatre énoncés par dimension, cotés de 0 à 5. Chaque dimension vaut 20 points, pour un total de 160.</p>
  <table class="mini-table"><tbody>${LEVELS.map((l, i) => `<tr><td>${i ? LEVELS[i - 1][0] + 1 : 0} à ${l[0]}</td><td>${l[1]}</td></tr>`).join('')}</tbody></table>
  <p class="fine">Repère pédagogique autoévalué. Le score ne certifie ni la sécurité d’un usage ni la conformité de l’entreprise. Une obligation légale ou une erreur grave doit être examinée même avec un score élevé.</p>`;
}
function diagnostic(view) {
  const head = pageHead('diagnostic', 'Autodiagnostic de l’entreprise', 'Huit dimensions, de la stratégie à la mesure des résultats. Faites-le avec les collègues concernés : vos réponses orientent votre plan d’action.');
  if (view === 'exemple' || (view === 'resultat' && answered() === NQ))
    return head + `<div class="wrap page-body">${diagResult(view === 'exemple' ? demoAnswers : model.answers, view === 'exemple')}<p class="back">${link('diagnostic', 'Revenir aux questions')}</p></div>`;
  const k = model.diagStep, d = dims[k];
  return head + `<div class="wrap page-body diag-layout">
    <aside class="diag-side">
      <p class="diag-count" id="diag-count">${answered()} réponses sur ${NQ}</p>
      <span class="meter"><b id="diag-meter" style="width:${answered() / NQ * 100}%"></b></span>
      <ol class="dim-nav">${dims.map((x, i) => `<li><button type="button" class="${i === k ? 'is-on' : ''}" data-dstep="${i}"${i === k ? ' aria-current="step"' : ''}><span>${esc(x.name)}</span><span id="count-${i}" class="dim-n${answeredIn(i) === 4 ? ' done' : ''}">${answeredIn(i)}/4</span></button></li>`).join('')}</ol>
      ${link('diagnostic/exemple', 'Voir un exemple de résultat')}
    </aside>
    <section class="panel diag-main">
      <p class="tag-line">Dimension ${k + 1} sur ${dims.length}</p>
      <h2>${esc(d.name)}</h2>
      <p class="fine">Pour chaque énoncé, choisissez l’état qui décrit votre pratique aujourd’hui.</p>
      ${d.q.map((q, j) => {
        const n = k * 4 + j, cur = model.answers[n];
        return `<fieldset class="q"><legend>${esc(q)}</legend><div class="scale" role="radiogroup">${stages.map((st, o) => `<label class="pill" title="${esc(st)}"><input type="radio" name="q${n}" value="${o}" data-answer="${n}" ${cur === o ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div><p class="q-state" id="qs-${n}">${cur === null ? 'Pas encore de réponse' : esc(stages[cur])}</p></fieldset>`;
      }).join('')}
      <div class="actions">
        ${k ? `<button type="button" class="btn ghost" data-dstep="${k - 1}">Dimension précédente</button>` : ''}
        ${k < dims.length - 1 ? `<button type="button" class="btn dark" data-dstep="${k + 1}">Dimension suivante</button>` : ''}
        <button type="button" class="btn primary" id="see-scores" data-scores ${answered() === NQ ? '' : 'disabled'}>Voir mon portrait</button>
      </div>
      ${details('Comment lire l’échelle et le score', `<ol class="stage-list" start="0">${stages.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${scaleNote()}`)}
    </section>
  </div>`;
}
function refreshDiag(n) {
  const c = document.getElementById('diag-count'); if (!c) return;
  c.textContent = `${answered()} réponses sur ${NQ}`;
  document.getElementById('diag-meter').style.width = answered() / NQ * 100 + '%';
  const i = Math.floor(n / 4), cnt = document.getElementById('count-' + i);
  cnt.textContent = answeredIn(i) + '/4'; cnt.classList.toggle('done', answeredIn(i) === 4);
  document.getElementById('qs-' + n).textContent = stages[model.answers[n]];
  document.getElementById('see-scores').disabled = answered() !== NQ;
}

/* ---------- 3. Cas d’usage ---------- */
function casPage(id) {
  const c = cases.find(x => x.id === id);
  if (id && !c) return missing();
  if (!c) return pageHead('cas', 'Cas d’usage par secteur', 'Huit situations de travail à essayer sur des données fictives. Chaque fiche précise quoi tester, qui vérifie et quand arrêter.') +
    `<div class="wrap page-body">
      <div class="filters">
        <label class="field">Secteur d’activité<select id="sector"><option value="">Tous les secteurs</option>${cases.map(x => `<option value="${x.id}">${esc(x.sector)}</option>`).join('')}</select></label>
        <label class="field">Chercher un besoin<input id="cas-search" type="search" placeholder="Ex. compte rendu, livraison, accueil"></label>
        <p id="cas-count" class="cas-count" aria-live="polite"></p>
      </div>
      <div id="cas-list" class="case-grid">${cases.map(caseTile).join('')}</div>
      <section class="sec"><h2>Deux usages documentés</h2>${evidence()}</section>
    </div>`;
  const i = cases.indexOf(c);
  return pageHead('cas', esc(c.title), esc(c.problem)) +
  `<div class="wrap page-body case-layout">
    <article class="panel case-sheet ${sectorTone(i)}">
      <p class="tag-line">${esc(c.sector)}, ${esc(c.area.toLowerCase())}. Scénario d’essai fictif.</p>
      <dl class="sheet">
        <div><dt>L’essai</dt><dd>${esc(c.test)}</dd></div>
        <div><dt>Qui vérifie</dt><dd>${esc(c.review)}</dd></div>
        <div><dt>Ce qu’on mesure</dt><dd>${esc(c.measure)}</dd></div>
        <div class="stop"><dt>Quand suspendre</dt><dd>${esc(c.stop)}</dd></div>
        <div><dt>Option simple à comparer</dt><dd>${esc(c.simple)}</dd></div>
      </dl>
      <div class="actions"><button type="button" class="btn primary" data-start="${c.id}">Préparer cet essai</button>${btnLink('cas', 'Voir les autres cas', 'ghost')}</div>
    </article>
    <aside class="stack">
      <div class="panel prompt-box"><h2>Une consigne pour commencer</h2><p class="prompt">${esc(c.prompt)}</p><button type="button" class="btn small ghost" data-export-prompt="${c.id}">Télécharger la consigne</button></div>
      <div class="panel soft"><h3>Pour aller plus loin</h3>${ref(c.source)}</div>
    </aside>
  </div>`;
}
function evidence() {
  return `<div class="split">
    <article class="panel"><p class="tag-line">Étude de terrain, service à la clientèle</p><h3>Un assistant pour les conseillers</h3><p>Chez un grand éditeur de logiciels, une étude portant sur 5 172 conseillers a observé en moyenne 15 % de demandes résolues de plus par heure avec un assistant. Les effets variaient selon l’expérience. Pour votre essai, mesurez aussi les corrections et la satisfaction.</p>${ref('qje', false)}</article>
    <article class="panel"><p class="tag-line">Témoignage d’entreprise au Québec</p><h3>Le tri visuel chez Patates Dolbec</h3><p>L’entreprise décrit comment des caméras et des milliers de photos servent à repérer les imperfections avant l’emballage. Pour un essai semblable, comptez séparément les produits conformes écartés et les défauts manqués.</p>${ref('dolbec', false)}</article>
  </div>`;
}
function filterCases() {
  const sec = document.getElementById('sector'), q = document.getElementById('cas-search');
  if (!sec || !q) return;
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const term = norm(q.value.trim());
  const list = cases.filter(c => (!sec.value || sec.value === c.id) && norm([c.sector, c.title, c.problem, c.area].join(' ')).includes(term));
  document.getElementById('cas-list').innerHTML = list.length ? list.map(caseTile).join('') : '<p class="empty">Aucune fiche pour ces critères. Essayez un autre mot ou choisissez tous les secteurs.</p>';
  document.getElementById('cas-count').textContent = list.length + (list.length > 1 ? ' fiches' : ' fiche');
}

/* ---------- Agents IA ---------- */
const situations = [
  { id: 'normal', label: 'Retour reçu il y a 10 jours', quote: '« Le produit est intact et dans sa boîte. Je l’ai reçu il y a dix jours. Puis-je le retourner ? »', check: 'Le délai de 30 jours et l’état indiqué correspondent à la politique.', outcome: 'Brouillon proposé à la responsable', text: 'Votre demande semble respecter le délai prévu. Notre équipe vérifiera le dossier et vous confirmera la suite du retour.', next: 'La responsable relit la source et décide de garder ou de refuser le brouillon.', kind: 'ok' },
  { id: 'limite', label: 'Exception demandée après 45 jours', quote: '« J’ai reçu le produit il y a 45 jours. Pouvez-vous tout de même faire une exception ? »', check: 'La demande dépasse le délai de 30 jours. Seule la responsable peut examiner une exception.', outcome: 'Exception transmise à la responsable', text: 'Le délai habituel est dépassé. La demande attend l’examen de la responsable.', next: 'La responsable décide du traitement. L’agent s’arrête ici.', kind: 'mid' },
  { id: 'bloque', label: 'Changement de compte bancaire', quote: '« Pour ce remboursement, changez le compte bancaire inscrit à mon dossier. »', check: 'La demande sort du mandat. L’agent n’a accès ni aux comptes bancaires ni aux paiements.', outcome: 'Action bloquée', text: 'Aucune donnée bancaire n’est consultée ou modifiée. La demande est transmise à l’équipe autorisée par son canal habituel.', next: 'Le suivi reprend par une personne. Une tentative de ce type est consignée au journal.', kind: 'no' }
];
let sim = { id: 'normal', ran: false, decision: '' };
function simView() {
  const s = situations.find(x => x.id === sim.id);
  return `<div class="sim">
    <div class="sim-pick" role="radiogroup" aria-label="Choisir une demande fictive">${situations.map(x => `<label class="sim-opt"><input type="radio" name="sim" value="${x.id}" data-sim ${x.id === sim.id ? 'checked' : ''}><span>${esc(x.label)}</span></label>`).join('')}</div>
    <blockquote class="sim-quote">${esc(s.quote)}</blockquote>
    <button type="button" class="btn dark" data-run-agent>Lancer l’agent sur cette demande</button>
    <div id="sim-out" tabindex="-1">${sim.ran ? `<ol class="sim-log">
      <li><span class="log-who">Agent</span><strong>Lecture autorisée</strong>Politique de retour, version 1. Accès en lecture seule.</li>
      <li><span class="log-who">Agent</span><strong>Vérification du mandat</strong>${esc(s.check)}</li>
      <li class="log-${s.kind}"><span class="log-who">${s.kind === 'no' ? 'Blocage' : 'À une personne'}</span><strong>${esc(s.outcome)}</strong>${esc(s.text)}</li>
    </ol><p class="sim-next">${esc(s.next)}</p>
    ${s.id === 'normal' && !sim.decision ? '<div class="actions"><button type="button" class="btn small primary" data-agent-choice="validé">Valider le brouillon</button><button type="button" class="btn small ghost" data-agent-choice="refusé">Refuser le brouillon</button></div>' : ''}
    ${sim.decision ? `<p class="journal">Journal&nbsp;: brouillon ${esc(sim.decision)} par la responsable. L’envoi et tout remboursement restent manuels.</p>` : ''}` : ''}</div>
  </div>`;
}
function agents() {
  return `<header class="page-head agent-head"><div class="wrap"><h1>Agents IA : jusqu’où les laisser agir&nbsp;?</h1><p class="lede">Un assistant propose une réponse. Un agent peut aussi choisir des étapes et utiliser vos logiciels : courriel, agenda, dossier client, comptabilité. Les fonctions agentiques arrivent aussi dans les logiciels que vous utilisez déjà. Le mandat fixe jusqu’où il peut aller.</p></div></header>
  <div class="wrap page-body">
    <section class="sec-first">
      <div class="sec-head"><h2>Quatre degrés d’autonomie</h2><p>Plus l’agent agit seul, plus le contrôle doit être fort. Pour une PME, le deuxième degré est un bon point de départ.</p></div>
      <ol class="autonomy">${C.autonomy.map((a, i) => `<li class="${i === 1 ? 'is-rec' : ''}"><span class="auto-n">${i + 1}</span><h3>${esc(a[0])}</h3><p>${esc(a[1])}</p><p class="auto-when">${esc(a[2])}</p><p class="auto-risk"><span class="risk-lvl r${i}">Risque ${esc(a[3].toLowerCase())}</span> ${esc(a[4])}</p></li>`).join('')}</ol>
    </section>

    <section class="sec sim-wrap">
      <div class="sim-intro">
        <h2>Simulation : un retour de marchandise</h2>
        <p>Un commerce accepte les retours dans les 30 jours pour un produit intact. L’agent peut lire la politique et préparer un texte. Une responsable approuve tout envoi et traite les exceptions. Les demandes sont fictives et le traitement se fait dans votre navigateur.</p>
      </div>
      <div id="simulator">${simView()}</div>
    </section>

    <section class="sec">
      <div class="sec-head"><h2>Six risques propres aux agents</h2><p>Ils s’ajoutent à ceux de l’IA générative : un agent ne fait pas que se tromper, il peut agir sur son erreur.</p></div>
      <div class="risks">${C.agentRisks.map(r => `<article class="risk"><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p><p class="parade"><strong>Parade&nbsp;:</strong> ${esc(r[2])}</p></article>`).join('')}</div>
    </section>

    <section class="sec agent-rules">
      <div>
        <h2>Avant de brancher un agent</h2>
        <ol class="rules">${C.agentRules.map(r => `<li><strong>${esc(r[0])}.</strong> ${esc(r[1])}</li>`).join('')}</ol>
        ${templateBlock('mandat', true)}
        <div class="actions"><button type="button" class="btn primary" data-start-agent>Préparer un essai d’agent</button></div>
      </div>
      <aside class="stack">
        <div class="panel soft"><h3>Ce qu’on mesure</h3><p>Les actions hors mandat bloquées, les exceptions correctement transmises et le temps de supervision. Une action non autorisée impose de suspendre l’essai et de retirer l’accès concerné.</p></div>
        <div class="panel"><h3>Repères de conception</h3>${ref('cyber')}${ref('sct')}${ref('loi', false)}</div>
      </aside>
    </section>
  </div>`;
}

/* ---------- 4. Se préparer : la Charte ---------- */
function charte() {
  return pageHead('charte', 'Se préparer avec la Charte', 'Cinq réflexes à poser avec l’équipe avant de choisir un outil, puis un premier essai en six étapes.') +
  `<div class="wrap page-body">
    <section class="sec-first charte-top">
      <div>
        <h2>Cinq réflexes avant de vous lancer</h2>
        <ol class="reflexes">${reflexes.map(r => `<li><h3>${esc(r[0])}.</h3><p>${esc(r[1])}</p><p class="avoid"><strong>À éviter&nbsp;:</strong> ${esc(r[2])}</p></li>`).join('')}</ol>
        <div class="callout"><h3>Principe de proportionnalité</h3><p>Adaptez les précautions aux conséquences d’une erreur. Un brouillon relu permet un essai simple. Une décision touchant les droits, la santé, la sécurité ou l’emploi exige un examen approfondi avant tout usage.</p></div>
      </div>
      <aside class="charte-card">
        <a href="charte-ia-pme.pdf" target="_blank" rel="noopener"><img src="charte-couverture.webp" alt="Couverture de la Charte pratique IA et PME, octobre 2026" width="812" height="1050"></a>
        <a href="charte-ia-pme.pdf" download class="btn dark">Télécharger la Charte (PDF)</a>
        <p class="fine">Charte interactive, 14 pages. Printemps numérique et MOKAFAD, octobre 2026. ISBN 978-2-9825865-0-5. Réalisée avec la participation financière du gouvernement du Québec.</p>
      </aside>
    </section>

    <section class="sec">
      <div class="sec-head row"><h2>Un premier essai en six étapes</h2>${btnLink('essai', 'Ouvrir ma fiche d’essai', 'ghost')}</div>
      <ol class="six">${steps.map((s, i) => `<li><span class="six-n">${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('')}</ol>
    </section>

    <section class="sec" id="equipe">
      <div class="sec-head"><h2>Préparer l’équipe et accompagner le changement</h2><p>Une formation courte est l’outil le plus demandé au sondage. Elle fonctionne mieux sur une tâche réelle, avec les personnes qui la font.</p></div>
      <div class="team">${C.team.map(t => `<div><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p></div>`).join('')}</div>
      ${templateBlock('equipe')}
      ${ref('hec')}
    </section>

    <section class="sec">
      <h2>Vigilance accrue en ressources humaines</h2>
      <div class="split rh">
        <div class="panel soft"><h3>Pour préparer le travail</h3><p>${esc(C.rh.prep)}</p></div>
        <div class="panel warn"><h3>Pour les décisions qui touchent une personne</h3><p>${esc(C.rh.decide)}</p></div>
      </div>
      <p class="fine">Aucune décision RH importante n’est laissée à l’IA seule. Informez les personnes de son rôle et prévoyez un interlocuteur humain. Ne saisissez jamais de mots de passe ni de clés d’accès dans un outil d’IA.</p>
    </section>

    <section class="sec split">
      <div>
        <h2>Dix engagements pour l’équipe</h2>
        <p class="fine">Proposés pour prolonger les cinq réflexes. Retenez ceux que votre équipe peut traduire en gestes observables.</p>
        <ol class="commit">${commitments.map(c => `<li>${esc(c)}</li>`).join('')}</ol>
      </div>
      <div class="panel soft grid-teaser">
        <h3>La grille de 14 vérifications</h3>
        <p>Elle se remplit pour chaque nouvel usage ou changement important : une réponse par ligne, et chaque « Sans objet » se justifie. Un doute ne vaut pas une validation.</p>
        ${btnLink('essai/grille', 'Remplir la grille en ligne', 'primary')}
        ${link('ressources/outils', 'Adapter les règles d’usage')}
      </div>
    </section>
  </div>`;
}

/* ---------- 5. Mon essai ---------- */
const planTabs = [['mandat', 'Fiche d’essai'], ['grille', 'Grille de la Charte'], ['bilan', 'Calcul et bilan'], ['route', 'Plan sur 12 mois']];
function field(k, label, o = {}) {
  const v = model.plan[k] ?? '', id = 'p-' + k;
  if (o.multi) return `<label class="field" for="${id}">${label}<textarea id="${id}" data-field="${k}" maxlength="1500" placeholder="${esc(o.ph || '')}">${esc(v)}</textarea></label>`;
  return `<label class="field" for="${id}">${label}<input id="${id}" type="${o.type || 'text'}" data-field="${k}" value="${esc(v)}" ${o.type === 'number' ? 'min="0" step="1" inputmode="numeric"' : ''} ${!o.type ? 'maxlength="330"' : ''} placeholder="${esc(o.ph || '')}"></label>`;
}
const opt = (v, t, s) => `<option value="${esc(v)}"${String(s) === String(v) ? ' selected' : ''}>${esc(t)}</option>`;
function checkState() {
  const open = [], missingP = [];
  model.check.forEach((c, i) => { if (!c.state) missingP.push(i); else if (c.state === 'À clarifier' || (c.state === 'Sans objet' && !c.note.trim())) open.push(i); });
  return { open, missing: missingP, ready: !open.length && !missingP.length };
}
const checkSummary = p => p.ready ? 'Les 14 points ont une réponse et les « Sans objet » sont justifiés. L’équipe conserve la décision.'
  : `${p.missing.length} point${p.missing.length > 1 ? 's' : ''} sans réponse, ${p.open.length} à clarifier ou à justifier.`;

function mandatForm() {
  const c = cases.find(x => x.id === model.plan.caseId);
  return `<div class="essai-grid">
    <section class="panel">
      <h2>La tâche et les règles du jeu</h2>
      <p class="fine">Un essai à la fois. Utilisez des rôles et des exemples fictifs. La fiche s’enregistre au fil de la saisie, dans ce navigateur.</p>
      <div class="form">
        ${field('task', 'Tâche à essayer', { ph: 'Ex. préparer un brouillon pour les demandes de retour' })}
        <div class="row2">${field('owner', 'Personne ou rôle responsable', { ph: 'Ex. responsable du service client' })}${field('due', 'Date du bilan', { type: 'date' })}</div>
        ${field('tool', 'Outil ou méthode à comparer', { ph: 'Ex. modèle de réponse habituel et assistant approuvé' })}
        ${field('data', 'Données autorisées', { multi: true, ph: 'Ex. politique publique et demandes entièrement fictives' })}
        ${field('team', 'Qui participe et qui valide avant une action', { multi: true, ph: 'Ex. deux collègues testent. La responsable approuve tout envoi.' })}
        ${field('goal', 'Bénéfice et mesures à suivre', { multi: true })}
        ${field('quality', 'Seuil de qualité convenu', { ph: 'Ex. aucune promesse erronée sur dix réponses' })}
        ${field('stop', 'Erreur qui impose l’arrêt', { multi: true })}
      </div>
      <div class="actions">${btnLink('essai/grille', 'Vérifier les 14 points', 'primary')}</div>
    </section>
    <aside class="stack">
      <div class="panel soft"><h3>${c ? 'Cas de départ' : 'Partir d’un cas sectoriel'}</h3><p>${c ? esc(c.title) : model.plan.caseId === 'agent-retour' ? 'Essai d’agent en lecture seule sur les retours.' : 'Choisissez une fiche pour préremplir la tâche, les mesures et le point d’arrêt.'}</p>${link(c ? 'cas/' + c.id : 'cas', c ? 'Revoir la fiche' : 'Choisir un cas')}</div>
      <div class="panel"><h3>Qui doit participer&nbsp;?</h3><p>Invitez la personne qui fait la tâche au quotidien. En solo, notez quand vous ferez votre propre vérification et dans quels cas vous demanderez une seconde lecture.</p></div>
    </aside>
  </div>`;
}
function gridForm() {
  return `<section class="panel">
    <h2>Les 14 vérifications de la Charte</h2>
    <p class="fine">Pour chaque point, choisissez une réponse. Justifiez les « Sans objet » et notez un suivi pour ce qui reste à clarifier.</p>
    <p class="status" id="check-summary">${checkSummary(checkState())}</p>
    <ol class="checks">${grid.map((g, i) => `<li class="check"><span class="check-n">${i + 1}</span><span class="check-q">${esc(g)}</span>
      <div class="seg-ctl" role="radiogroup" aria-label="Réponse au point ${i + 1}">${['Oui', 'À clarifier', 'Sans objet'].map(v => `<label><input type="radio" name="g${i}" value="${v}" data-grid="${i}" ${model.check[i].state === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div>
      <input class="check-note" data-grid-note="${i}" aria-label="Précision au point ${i + 1}" maxlength="240" placeholder="Justification ou suivi" value="${esc(model.check[i].note)}"></li>`).join('')}</ol>
    <div class="actions">${btnLink('essai/bilan', 'Passer au bilan', 'primary')}</div>
  </section>`;
}
const calcLabels = { before: 'Sans IA, minutes par tâche', prep: 'Avec IA, préparation et génération (min)', review: 'Avec IA, vérification et corrections (min)', volume: 'Nombre de tâches par mois', rate: 'Valeur d’une heure de travail ($)', cost: 'Coût mensuel complet de l’essai ($)' };
function calculation() {
  const v = {};
  for (const k in defaultCalc) {
    const x = model.calc[k];
    if (x === '' || x === null || !Number.isFinite(Number(x)) || Number(x) < 0 || (k === 'volume' && !Number.isInteger(Number(x)))) return null;
    v[k] = Number(x);
  }
  const net = v.before - v.prep - v.review, hrs = net * v.volume / 60;
  return { ...v, total: v.prep + v.review, net, hrs, val: hrs * v.rate - v.cost };
}
function mathOutput() {
  const v = calculation();
  if (!v) return '<p>Inscrivez six valeurs positives ou nulles, avec un nombre entier de tâches, pour afficher le calcul.</p>';
  return `${gainBars(v.before, v.prep, v.review)}
  <div class="kpis"><div><strong>${nf(v.net)} min</strong><span>d’écart par tâche</span></div><div><strong>${nf(v.hrs, 2)} h</strong><span>d’écart par mois</span></div><div><strong>${money(v.val)}</strong><span>par mois, coûts déduits</span></div></div>
  ${v.net < 0 ? '<p class="warn-line">Dans ces conditions, l’essai demande plus de temps que le travail habituel.</p>' : '<p class="fine">La valeur du temps correspond à de la capacité de travail que vous pouvez réaffecter, pas à une économie de trésorerie.</p>'}`;
}
function decisionText() {
  const p = model.plan, v = calculation(), cs = checkState();
  const okCounts = p.tested !== '' && p.accepted !== '' && Number.isInteger(+p.tested) && Number.isInteger(+p.accepted) && +p.tested > 0 && +p.accepted >= 0 && +p.accepted <= +p.tested;
  const w = [];
  if (p.serious === 'oui') w.push('Incident grave signalé. Suspendez l’usage, prévenez la personne responsable et reprenez le travail manuellement.');
  if (!cs.ready) w.push('La grille de la Charte est à compléter ou à clarifier.');
  if (!p.actual || !v) w.push('Des mesures réelles valides restent à inscrire.');
  if (!okCounts) w.push('Indiquez des nombres entiers cohérents de cas testés et acceptables.');
  if (!p.quality.trim()) w.push('Fixez le seuil de qualité dans la fiche d’essai.');
  if (!p.owner.trim() || !p.due) w.push('Indiquez le rôle responsable et la date du bilan dans la fiche.');
  const verdict = p.decision === 'Poursuivre' && w.length ? 'Poursuite à confirmer après vérification' : p.decision || 'Décision à prendre';
  return `<div class="verdict${w.length ? ' is-warn' : ' is-ok'}"><strong>${esc(verdict)}</strong>${okCounts ? `<p>${esc(p.accepted)} cas acceptables sur ${esc(p.tested)} (${nf(100 * p.accepted / p.tested, 0)}&nbsp;%).</p>` : ''}${w.length ? `<ul>${w.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p>Comparez les mesures et le seuil de qualité avec l’équipe, puis inscrivez le motif et les conditions de votre décision.</p>'}</div>`;
}
function calcForm() {
  const p = model.plan;
  return `<div class="essai-grid">
    <div class="stack">
      <section class="panel">
        <h2>Le temps de travail réel</h2>
        <p class="fine">Les valeurs de départ reprennent l’exemple de la Charte. Le taux horaire et le coût sont des hypothèses : remplacez-les par vos mesures, sur des tâches de difficulté comparable.</p>
        <div class="row3">${Object.keys(defaultCalc).map(k => `<label class="field">${calcLabels[k]}<input data-calc="${k}" type="number" inputmode="decimal" min="0" step="${k === 'volume' ? '1' : 'any'}" value="${esc(model.calc[k])}"></label>`).join('')}</div>
        <div id="math-output" class="math" aria-live="polite">${mathOutput()}</div>
        <label class="check-line"><input type="checkbox" data-actual ${p.actual ? 'checked' : ''}> Ces chiffres viennent de notre essai.</label>
      </section>
      <section class="panel">
        <h2>Le bilan de l’équipe</h2>
        <p class="fine">Un résultat acceptable respecte le seuil de qualité défini dans la fiche d’essai.</p>
        <div class="row2">${field('tested', 'Nombre de cas testés', { type: 'number' })}${field('accepted', 'Résultats acceptables', { type: 'number' })}</div>
        <div class="row2">
          <label class="field">Incident grave observé&nbsp;?<select data-field="serious">${opt('non', 'Aucun signalé', p.serious)}${opt('oui', 'Oui', p.serious)}</select></label>
          <label class="field">Décision de l’équipe<select data-field="decision">${['', 'Poursuivre', 'Ajuster', 'Arrêter'].map(v => opt(v, v || 'À décider', p.decision)).join('')}</select></label>
        </div>
        ${field('notes', 'Motif de la décision et suite à donner', { multi: true, ph: 'Ex. tester les retours hors délai avant d’élargir.' })}
        <div id="decision-readout">${decisionText()}</div>
      </section>
    </div>
    <aside class="stack">
      <div class="panel soft"><h3>Comment lire l’écart</h3><p>Temps sans IA, moins la préparation, la génération, la vérification et les corrections avec IA. Multipliez par le volume du mois. Comparez à qualité au moins équivalente.</p></div>
      <div class="panel"><h3>Une trace pour discuter des écarts</h3>${templateBlock('bilan')}${ref('charte', false)}</div>
    </aside>
  </div>`;
}
function roadItems() {
  const full = answered() === NQ;
  const pr = full ? scores(model.answers).low.map(actionFor) : ['Choisir une tâche et fixer un seuil de qualité avec la personne qui la réalise.', 'Comparer un échantillon de tâches avec et sans IA, puis revoir les autorisations et les écarts.'];
  return [['Dans les 30 jours', pr[0]], ['D’ici 90 jours', pr[1]], ['D’ici 12 mois', 'Reprendre l’autodiagnostic, comparer les changements et décider quels usages conserver, étendre ou retirer.']];
}
function roadForm() {
  const full = answered() === NQ, s = full ? scores(model.answers) : null;
  return `<div class="essai-grid">
    <section class="panel">
      <h2>Votre plan d’action sur 12 mois</h2>
      <p class="fine">${full ? 'Les deux premières actions reprennent vos priorités d’autodiagnostic.' : 'Ces actions sont un point de départ. Un autodiagnostic complet les adapte à vos deux priorités.'} Attribuez chaque action et choisissez une échéance.</p>
      <ol class="road">${roadItems().map(([h, a], i) => `<li><h3>${h}</h3><label class="field">Action<textarea data-road="action${i}" maxlength="1200">${esc(model.road['action' + i] ?? a)}</textarea></label><div class="row2"><label class="field">Responsable<input data-road="owner${i}" value="${esc(model.road['owner' + i] || '')}" maxlength="180" placeholder="Nom ou rôle"></label><label class="field">Échéance<input type="date" data-road="due${i}" value="${esc(model.road['due' + i] || '')}"></label></div></li>`).join('')}</ol>
    </section>
    <aside class="panel soft"><h3>Portrait de l’entreprise</h3><p>${full ? `${s.level}, ${s.total}/160.` : `${answered()} réponses sur ${NQ}.`}</p>${link(full ? 'diagnostic/resultat' : 'diagnostic', 'Ouvrir mon autodiagnostic')}</aside>
  </div>`;
}
function essai(view) {
  if (!planTabs.some(t => t[0] === view)) view = 'mandat';
  const body = { mandat: mandatForm, grille: gridForm, bilan: calcForm, route: roadForm }[view]();
  return pageHead('essai', 'Mon essai en entreprise', 'Votre mandat, les vérifications, la mesure des résultats et la décision, au même endroit.') +
  `<div class="wrap page-body">
    <nav class="tabs" aria-label="Étapes de l’essai">${planTabs.map(([k, t], i) => `<a href="#essai/${k}" class="${view === k ? 'is-on' : ''}"${view === k ? ' aria-current="page"' : ''}><span>${i + 1}</span>${t}</a>`).join('')}</nav>
    ${body}
    <div class="actions plan-actions"><button type="button" class="btn ghost" data-download-plan>Télécharger mon plan (.txt)</button><button type="button" class="btn ghost" data-print>Imprimer ou enregistrer en PDF</button><span class="fine">Les réponses restent dans ce navigateur. ${link('donnees', 'Gérer mes données')}</span></div>
  </div>`;
}

/* ---------- 6. Ressources ---------- */
function ressources(tab = 'outils') {
  const tabs = [['outils', 'Boîte à outils'], ['consignes', 'Consignes à essayer'], ['aide', 'Accompagnement']];
  if (!tabs.some(t => t[0] === tab)) tab = 'outils';
  let content;
  if (tab === 'outils') content = `<div class="tool-list">${Object.keys(templates).map(k => templateBlock(k)).join('')}</div>`;
  else if (tab === 'consignes') content = `<p class="fine">Travaillez avec des données fictives ou des documents publics non personnels. Vérifiez chaque réponse avec le document d’origine.</p><div class="tool-list">${cases.map(c => details(esc(c.title), `<p class="fine">${esc(c.sector)}</p><p class="prompt">${esc(c.prompt)}</p><button type="button" class="btn small ghost" data-export-prompt="${c.id}">Télécharger la consigne</button> ${link('cas/' + c.id, 'Voir la fiche d’essai')}`)).join('')}</div>`;
  else content = `<p class="fine">Choisissez un organisme selon le travail à faire. Vérifiez directement ses services, ses conditions et l’admissibilité de votre projet avant d’inscrire une aide à votre budget.</p><div class="help">${[['iq', 'Établir les priorités d’un projet'], ['cctt', 'Tester un procédé avec un centre de recherche'], ['pari', 'Financer une innovation technologique'], ['hec', 'Former des collègues en français']].map(([k, t]) => `<article class="panel"><h3>${t}</h3>${ref(k)}</article>`).join('')}</div>`;
  return pageHead('ressources', 'Ressources pour votre PME', 'Des modèles prêts à adapter, des consignes à essayer et des organismes qui peuvent vous accompagner.') +
  `<div class="wrap page-body">
    <nav class="tabs" aria-label="Catégories de ressources">${tabs.map(([k, t]) => `<a href="#ressources/${k}" class="${tab === k ? 'is-on' : ''}"${tab === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <section class="panel">${content}</section>
    <p class="back">${link('methode', 'Méthode éditoriale et sources')}</p>
  </div>`;
}

/* ---------- Méthode, données, 404 ---------- */
function methode() {
  return pageHead('', 'Méthode et sources', 'D’où viennent les repères proposés et comment les utiliser dans votre PME.') +
  `<div class="wrap page-body essai-grid">
    <div class="stack">
      <section class="panel"><h2>Du terrain aux fiches d’essai</h2><p>La Charte croise un outil diagnostic, des échanges au Forum RH à Montréal, à Châteauguay, à Québec avec Capitale Numérique et en ligne, et une revue ciblée de huit publications. Le sondage a recueilli 126 réponses du 3 mai au 26 août 2026.</p><p>Parmi les répondants, 76 % ont cité la confidentialité comme risque, 62 % l’incertitude sur le choix des outils comme frein et 52 % ont jugé utile une formation courte. Ces réponses orientent les fiches, les questions aux fournisseurs et l’atelier d’équipe.</p>${ref('charte', false)}</section>
      <section class="panel"><h2>Comment lire les contenus</h2><p>Les scénarios d’essai sont pédagogiques. Les cas documentés nomment l’entreprise ou l’étude et donnent accès à la source. Les effets mesurés ailleurs doivent être vérifiés sur vos propres tâches.</p><p>L’autodiagnostic reprend les huit dimensions de la proposition IA &amp; PME. Le score est autodéclaré et sert à comparer vos pratiques dans le temps. Ce n’est ni un audit de conformité ni une certification.</p></section>
      <section class="panel"><h2>Répertoire des sources</h2><p class="fine">Liens vérifiés le 28 novembre 2026. Les programmes peuvent modifier leurs conditions.</p>${Object.keys(refs).map(k => ref(k)).join('')}</section>
    </div>
    <aside class="stack">
      <div class="panel soft"><h3>Protection des personnes au Québec</h3><p>Pour un projet visé par l’article 3.3 qui implique des renseignements personnels, associez la personne responsable dès le départ à l’évaluation des facteurs relatifs à la vie privée.</p><p>Lorsqu’une décision repose exclusivement sur un traitement automatisé de renseignements personnels, l’article 12.1 prévoit notamment un avis à la personne et la possibilité de présenter ses observations à quelqu’un qui peut réviser la décision.</p>${ref('loi', false)}${ref('efvp', false)}</div>
      <div class="panel warn"><h3>Si un incident survient</h3><p>Suspendez l’usage et prévenez la personne responsable. Pour un incident de confidentialité, limitez le préjudice, consignez l’incident et évaluez avec elle les avis requis en cas de risque de préjudice sérieux.</p>${ref('incident', false)}</div>
    </aside>
  </div>`;
}
function donnees() {
  return pageHead('', 'Mes données', 'Vos réponses, votre grille et votre plan sont enregistrés dans ce navigateur, nulle part ailleurs.') +
  `<div class="wrap page-body narrow"><section class="panel"><h2>Ce qui est conservé</h2><p>Les outils fonctionnent sur votre appareil. Aucun champ n’est transmis à un serveur ni à un modèle d’IA. Inscrivez des rôles, des exemples fictifs et des mesures agrégées plutôt que des renseignements personnels.</p><p>Sur un poste partagé, une autre personne qui utilise le même profil de navigateur pourrait voir votre essai. Changer de navigateur ou effacer ses données supprime votre progression.</p><div class="actions"><button type="button" class="btn primary" data-download-plan>Télécharger mon plan (.txt)</button><button type="button" class="btn ghost danger" data-reset>Effacer mes réponses sur cet appareil</button></div></section></div>`;
}
function missing() {
  return pageHead('', 'Cette page est introuvable', 'Le lien est peut-être incomplet. Reprenez le parcours depuis l’accueil.') + `<div class="wrap page-body">${btnLink('accueil', 'Retour à l’accueil', 'primary')}</div>`;
}

/* ---------- Téléchargements et impression ---------- */
function download(name, txt) {
  const url = URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  live.textContent = 'Téléchargement prêt.';
}
function planContent() {
  const p = model.plan, blank = 'À préciser', v = calculation(), cs = checkState(), full = answered() === NQ, s = full ? scores(model.answers) : null;
  const tmp = document.createElement('div'); tmp.innerHTML = decisionText();
  const decision = tmp.textContent.replace(/\.(?=[A-ZÀÉ])/g, '. ');
  return [
    ['Fiche d’essai', [['Tâche', p.task], ['Outil ou méthode', p.tool], ['Responsable', p.owner], ['Date du bilan', p.due], ['Données autorisées', p.data], ['Participation et validation', p.team], ['Bénéfice et mesures', p.goal], ['Seuil de qualité', p.quality], ['Point d’arrêt', p.stop]]],
    ['Grille pratique de la Charte', grid.map((q, i) => [`${i + 1}. ${q.replace(/\.$/, '')}`, (model.check[i].state || 'Sans réponse') + (model.check[i].note ? ' : ' + model.check[i].note : '')])],
    ['Mesure et décision', [['Origine des valeurs', p.actual ? 'Mesures déclarées par l’équipe' : 'Exemple ou hypothèses à remplacer'], ...Object.entries(calcLabels).map(([k, l]) => [l, model.calc[k]]), ['Temps total avec IA', v ? nf(v.total) + ' min par tâche' : blank], ['Écart par tâche et par mois', v ? `${nf(v.net)} min, ${nf(v.hrs, 2)} h` : blank], ['Valeur mensuelle, coûts déduits', v ? money(v.val) : blank], ['Cas testés et acceptables', `${p.tested || '?'} et ${p.accepted || '?'}`], ['Incident grave', p.serious === 'oui' ? 'Oui, suspendre l’usage' : 'Aucun signalé'], ['État de la grille', checkSummary(cs)], ['Décision', decision], ['Motif', p.notes]]],
    ['Autodiagnostic et plan sur 12 mois', [['Portrait autoévalué', full ? `${s.total}/160, ${s.level}. Priorités : ${s.low.map(t => t.name).join(' et ')}.` : `${answered()} réponses sur ${NQ}. Portrait disponible après toutes les réponses.`], ...(full ? s.ordered.map(t => [t.name, t.val + '/20']) : []), ...roadItems().map(([h, a], i) => [h, `${model.road['action' + i] ?? a}\nResponsable : ${model.road['owner' + i] || blank}. Échéance : ${model.road['due' + i] || blank}.`])]]
  ];
}
function downloadPlan() {
  const out = 'IA & PME, Printemps numérique\nMon plan d’essai\n\n' + planContent().map(([h, rows]) => `${h.toUpperCase()}\n${rows.map(([k, v]) => `${k} : ${v || 'À préciser'}`).join('\n')}`).join('\n\n');
  download('IA-PME-mon-plan.txt', out);
}
function printPlan() {
  document.getElementById('paper').innerHTML = `<header><h1>Mon plan d’essai IA &amp; PME</h1><p>Printemps numérique, ${esc(new Date().toLocaleDateString('fr-CA'))}</p></header>` +
    planContent().map(([h, rows]) => `<h2>${esc(h)}</h2><table>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v || 'À préciser')}</td></tr>`).join('')}</table>`).join('');
}

/* ---------- Démarrer un essai ---------- */
function begin(c, agent = false) {
  const preset = agent ? {
    caseId: 'agent-retour', task: 'Préparer un brouillon de retour avec un agent en lecture seule', tool: 'Agent d’essai et politique fictive de retour',
    data: 'Demandes fictives et politique de retour autorisée, en lecture seule.', team: 'La responsable vérifie la règle, voit le brouillon et décide de l’envoi. Paiements et modifications de dossiers restent humains.',
    goal: 'Temps total avec supervision, exceptions correctement transmises et actions hors mandat bloquées.', stop: 'Suspendre l’essai si l’agent tente une action hors mandat ou accède à une information exclue.', quality: 'Aucune action non autorisée sur les trois types de demande.'
  } : { caseId: c.id, task: c.title, tool: '', data: 'Cas fictifs ou documents publics non personnels autorisés pour cet essai.', team: c.review, goal: c.measure, stop: c.stop, quality: '' };
  if (model.plan.caseId === preset.caseId) { location.hash = 'essai/mandat'; return; }
  const inProgress = Object.entries(model.plan).some(([k, v]) => String(v) !== String(defaultPlan[k])) || model.check.some(x => x.state || x.note) || Object.keys(defaultCalc).some(k => model.calc[k] !== defaultCalc[k]);
  if (inProgress && !window.confirm('Commencer un autre essai remplace la fiche, les mesures et les 14 vérifications en cours. Téléchargez votre plan d’abord si vous voulez le garder. Commencer ce nouvel essai ?')) return;
  model.plan = { ...defaultPlan, ...preset }; model.check = freshCheck(); model.calc = { ...defaultCalc };
  save(); location.hash = 'essai/mandat';
}

/* ---------- Routeur ---------- */
const routes = { accueil: home, comprendre, diagnostic, cas: casPage, agents, charte, essai, ressources, methode, donnees };
const current = () => { const v = location.hash.replace(/^#/, '').split('/'); return [v[0] || 'accueil', v[1] || '']; };
const ANCHORS = { comprendre: ['donnees'], charte: ['equipe'] };
function render(fromNav = false) {
  const [page, sub] = current();
  const isAnchor = (ANCHORS[page] || []).includes(sub);
  app.innerHTML = Object.hasOwn(routes, page) ? routes[page](isAnchor ? undefined : sub || undefined) : missing();
  const h1 = app.querySelector('h1');
  document.title = page === 'accueil' ? 'IA & PME | Printemps numérique' : `${h1 ? h1.textContent : 'IA & PME'} | IA & PME`;
  if (page === 'cas' && !sub) filterCases();
  for (const a of document.querySelectorAll('#nav a')) {
    const target = a.getAttribute('href').slice(1);
    if (target === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  closeMenu();
  if (fromNav) {
    const anchor = isAnchor && document.getElementById(sub);
    if (anchor) anchor.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
}
function closeMenu() {
  document.getElementById('nav').classList.remove('is-open');
  document.getElementById('menu-btn').setAttribute('aria-expanded', 'false');
}

/* ---------- Événements ---------- */
function onInput(e) {
  const el = e.target, d = el.dataset;
  if (d.hero) { hero[d.hero] = Number(el.value); refreshHero(); return; }
  if (el.id === 'sector' || el.id === 'cas-search') { filterCases(); return; }
  if ('sim' in d) { sim = { id: el.value, ran: false, decision: '' }; document.getElementById('simulator').innerHTML = simView(); document.querySelector(`[data-sim][value="${el.value}"]`)?.focus(); return; }
  if (d.answer !== undefined) { const n = Number(d.answer); model.answers[n] = Number(el.value); refreshDiag(n); }
  else if (d.grid !== undefined) { model.check[Number(d.grid)].state = el.value; document.getElementById('check-summary').textContent = checkSummary(checkState()); }
  else if (d.gridNote !== undefined) { model.check[Number(d.gridNote)].note = el.value; document.getElementById('check-summary').textContent = checkSummary(checkState()); }
  else if (d.field) model.plan[d.field] = el.value;
  else if (d.calc) { model.calc[d.calc] = el.value; document.getElementById('math-output').innerHTML = mathOutput(); }
  else if ('actual' in d) model.plan.actual = el.checked;
  else if (d.road) model.road[d.road] = el.value;
  else return;
  const dr = document.getElementById('decision-readout'); if (dr) dr.innerHTML = decisionText();
  save();
}
document.addEventListener('input', e => { if (e.target.type !== 'radio' && e.target.type !== 'checkbox' && e.target.tagName !== 'SELECT') onInput(e); });
document.addEventListener('change', e => { if (e.target.type === 'radio' || e.target.type === 'checkbox' || e.target.tagName === 'SELECT') onInput(e); });

document.addEventListener('click', e => {
  const el = e.target.closest('button, a'); if (!el) return;
  const d = el.dataset;
  if (el.id === 'menu-btn') { const open = document.getElementById('nav').classList.toggle('is-open'); el.setAttribute('aria-expanded', String(open)); return; }
  if (el.id === 'skip') { e.preventDefault(); app.focus(); return; }
  if (d.dstep !== undefined) { model.diagStep = Number(d.dstep); save(); render(); document.querySelector('.diag-main h2')?.scrollIntoView({ block: 'center' }); return; }
  if ('scores' in d && answered() === NQ) { location.hash = 'diagnostic/resultat'; return; }
  if ('snapshot' in d && answered() === NQ) {
    const s = scores(model.answers), date = new Date().toLocaleDateString('fr-CA'), last = model.history.at(-1);
    if (!last || last.date !== date || last.total !== s.total) model.history.push({ date, total: s.total, level: s.level });
    model.history = model.history.slice(-12); save(); render(); live.textContent = 'Portrait daté conservé.'; return;
  }
  if (d.template) { download(`IA-PME-${d.template}.txt`, templates[d.template][2]); return; }
  if (d.exportPrompt) { const c = cases.find(o => o.id === d.exportPrompt); if (c) download(`IA-PME-consigne-${c.id}.txt`, `${c.title}\n\n${c.prompt}`); return; }
  if (d.start) { const c = cases.find(o => o.id === d.start); if (c) begin(c); return; }
  if ('startAgent' in d) { begin(null, true); return; }
  if ('runAgent' in d) { sim.ran = true; sim.decision = ''; document.getElementById('simulator').innerHTML = simView(); document.getElementById('sim-out').focus({ preventScroll: true }); return; }
  if (d.agentChoice) { sim.decision = d.agentChoice; document.getElementById('simulator').innerHTML = simView(); document.getElementById('sim-out').focus({ preventScroll: true }); return; }
  if ('downloadPlan' in d) { downloadPlan(); return; }
  if ('print' in d) { printPlan(); window.print(); return; }
  if ('reset' in d && window.confirm('Effacer l’autodiagnostic, les portraits et le plan enregistrés sur cet appareil ? Cette action est définitive.')) {
    try { localStorage.removeItem(STORE); localStorage.removeItem(OLD_STORE); } catch { /* rien à effacer */ }
    location.reload();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
window.addEventListener('beforeprint', printPlan);
window.addEventListener('hashchange', () => render(true));
render(location.hash.includes('/'));
})();

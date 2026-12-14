#!/usr/bin/env node
/* Vérificateur des contenus IA & PME
   - teste chaque lien externe de contenu.js;
   - repère les éléments dont la date de vérification dépasse le cycle de revue.
   Utilisation : node outils/verifier-contenus.mjs [--rapport rapport.md]
   Code de sortie 1 si un lien est brisé (404, 410, nom de domaine introuvable). */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const code = await readFile(path.join(racine, 'contenu.js'), 'utf8');
const bac = { window: {} };
vm.runInNewContext(code, bac);
const C = bac.window.IA_PME_CONTENU;

const auj = new Date(); auj.setHours(0, 0, 0, 0);
const echeance = iso => { const [a, m, j] = iso.split('-').map(Number); const d = new Date(a, m - 1, j); d.setMonth(d.getMonth() + C.meta.reviewMonths); return d; };
const jours = d => Math.round((d - auj) / 864e5);

async function tester(url) {
  const essai = async methode => {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(url, { method: methode, redirect: 'follow', signal: ctl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (verificateur IA-PME; Printemps numerique)', 'Accept-Language': 'fr-CA,fr;q=0.9' } });
      return { code: r.status, finale: r.url };
    } finally { clearTimeout(t); }
  };
  try {
    let r = await essai('HEAD');
    if (r.code >= 400) r = await essai('GET');
    return r;
  } catch (e) { return { code: 0, erreur: e.cause?.code || e.name }; }
}

const liens = Object.entries(C.refs).filter(([, r]) => /^https?:/.test(r[2]));
const res = [];
for (const [id, r] of liens) {
  const t = await tester(r[2]);
  let etat = 'ok';
  if (t.code === 404 || t.code === 410 || t.erreur === 'ENOTFOUND') etat = 'brisé';
  else if (t.code === 0 || t.code >= 400) etat = 'à vérifier à la main';
  res.push({ id, titre: r[1], url: r[2], code: t.code || t.erreur, etat, redirige: t.finale && t.finale !== r[2] ? t.finale : '' });
  process.stdout.write(`${etat === 'ok' ? '✓' : etat === 'brisé' ? '✗' : '?'} ${t.code || t.erreur} ${id}\n`);
}

const dates = [
  ...Object.entries(C.refs).map(([id, r]) => ({ type: 'Source', id, titre: r[1], date: r[4] })),
  ...C.cases.map(c => ({ type: 'Cas', id: c.id, titre: c.title, date: c.reviewed })),
  { type: 'Modèles', id: 'templates', titre: 'Boîte à outils', date: C.templatesReviewed }
].map(x => ({ ...x, reste: jours(echeance(x.date)) })).filter(x => x.reste <= 30).sort((a, b) => a.reste - b.reste);

const brises = res.filter(r => r.etat === 'brisé');
const manuels = res.filter(r => r.etat === 'à vérifier à la main');
let md = `# Vérification des contenus IA & PME\n\nDate : ${auj.toISOString().slice(0, 10)}. Liens testés : ${res.length}.\n\n`;
md += `## Liens brisés (${brises.length})\n\n` + (brises.length ? brises.map(r => `- **${r.titre}** (\`${r.id}\`) : ${r.code}. ${r.url}`).join('\n') : 'Aucun.') + '\n\n';
md += `## Liens à vérifier à la main (${manuels.length})\n\nCertains sites refusent les robots. Ouvrez ces liens dans un navigateur.\n\n` + (manuels.length ? manuels.map(r => `- ${r.titre} (\`${r.id}\`) : ${r.code}. ${r.url}`).join('\n') : 'Aucun.') + '\n\n';
const red = res.filter(r => r.redirige);
md += `## Redirections (${red.length})\n\n` + (red.length ? red.map(r => `- ${r.titre} : ${r.url} → ${r.redirige}`).join('\n') : 'Aucune.') + '\n\n';
md += `## Revue éditoriale due dans les 30 jours ou en retard (${dates.length})\n\nCycle de revue : ${C.meta.reviewMonths} mois.\n\n` + (dates.length ? dates.map(d => `- ${d.type} : ${d.titre} (\`${d.id}\`), vérifié le ${d.date}, ${d.reste < 0 ? `en retard de ${-d.reste} jours` : `à revoir dans ${d.reste} jours`}`).join('\n') : 'Rien à revoir pour le moment.') + '\n';

const i = process.argv.indexOf('--rapport');
if (i > 0 && process.argv[i + 1]) await writeFile(process.argv[i + 1], md);
console.log('\n' + md);
process.exit(brises.length ? 1 : 0);

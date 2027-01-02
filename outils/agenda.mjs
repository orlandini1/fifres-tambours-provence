// Exécuter depuis la racine avec Node. Le site publié reste entièrement statique.
import { readFileSync, writeFileSync } from 'node:fs';
import { datePrecise, selection, dateLongue, horaires, statut, echelleLieu } from '../js/manifestations.mjs';

const lire = nom => readFileSync(nom, 'utf8');
const echapper = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const base = lire('agenda.html');
const demo = process.argv.includes('--demo');
const fichier = demo ? 'agenda-demo' : 'agenda';
const source = JSON.parse(lire('data/' + fichier + '.json'));
const reference = '2027-01-02T12:00:00+01:00';

const ids = new Set();
for (const e of source) {
    if (!/^[a-z0-9-]+$/.test(e.id || '') || ids.has(e.id) || !e.titre || !e.commune ||
        !['pressenti', 'confirmé', 'effectué'].includes(e.statut) ||
        (e.statut === 'pressenti' && e.annonce !== true) ||
        (e.exception && (!['annulée', 'non effectuée', 'reportée'].includes(e.exception) || e.statut === 'effectué')) ||
        (!demo && e.statut !== 'effectué' && !datePrecise(e.debut)) ||
        (e.debut && !datePrecise(e.debut)) || (e.fin != null && (!e.debut || !datePrecise(e.fin) || e.fin < e.debut)) ||
        [e.heure, e.heureFin].some(h => h && !/^([01]\d|2[0-3]):[0-5]\d$/.test(h)) ||
        (e.position && (!e.source || !['commune','lieu'].includes(e.precision) ||
            e.position.length !== 2 || !e.position.every((n,i) => Number.isFinite(n) && Math.abs(n) <= (i ? 90 : 180)))) ||
        (e.programme && !e.programme.startsWith('https://')) || (e.image && (!e.alt || !e.image.startsWith('images/')))) {
        throw new Error('Manifestation à vérifier : ' + e.id);
    }
    ids.add(e.id);
}
const instant = demo ? new Date(reference) : new Date();
function generer(vue) {
    const archives = vue === 'archives';
    const liste = selection(source, vue, instant);
    const contenu = liste.length ? liste.map(e => {
        const infos = [e.lieu, horaires(e), e.type].filter(Boolean).join(' · ');
        return `<article><p>${echapper(dateLongue(e))}</p><h2>${echapper(e.commune)}</h2><p>${echapper(e.titre)}</p><p class="statut">${statut(e, archives)}</p>` +
            (infos ? `<p>${echapper(infos)}</p>` : '') +
            (echelleLieu(e) ? `<small>${echelleLieu(e)}</small>` : '') +
            (e.programme ? `<a href="${echapper(e.programme)}">Programme</a>` : '') + '</article>';
    }).join('\n                ') :
    archives ? '<p class="attente">Aucune manifestation archivée.</p>' : `<div class="attente">
                    <p>Aucune manifestation annoncée pour le moment.</p>
                    <a href="https://www.facebook.com/profile.php?id=100063363240680" target="_blank" rel="noopener noreferrer">Suivre la formation <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20"><path d="M3 17 17 3M5 3h12v12" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></a>
                </div>`;
    let page = base.replace(/class="agenda( vide)?"/, liste.length ? 'class="agenda"' : 'class="agenda vide"')
        .replace(/(<!-- début de la liste de secours -->)[\s\S]*?(<!-- fin de la liste de secours -->)/,
        (_, debut, fin) => debut + '\n                ' + contenu + '\n                ' + fin);
    if (demo) {
        page = page.replace('<title>Agenda', '<meta name="robots" content="noindex,nofollow"><title>Démonstration — données fictives · Agenda')
            .replace('<main id="contenu"', '<main id="contenu" data-reference="' + reference + '"')
            .replace('<div class="programme">', '<p class="demo">Démonstration — données fictives</p>\n    <div class="programme">');
    }
    if (archives) {
        page = page.replace('<title>Agenda', '<title>Archives')
            .replace('aria-current="page" href="agenda.html"', 'href="agenda.html"')
            .replace('href="archives.html"', 'aria-current="page" href="archives.html"')
            .replace('<main id="contenu"', '<main id="contenu" data-archives')
            .replace('<h1>Agenda</h1>', '<h1>Archives</h1>')
            .replace('<div class="bascule" hidden>', `<div class="filtre" hidden>
                <select id="annees" aria-label="Filtrer par année" aria-controls="frise atlas"></select>
                <span class="bilan" role="status"></span>
                <div class="bascule" hidden>`)
            .replace('<div id="frise">', '</div>\n            <div id="frise">');
    }
    writeFileSync((archives ? vue : fichier) + '.html', page);
}
generer('agenda');
if (!demo) generer('archives');

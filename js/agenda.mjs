import { selection, dateCourte, dateLongue, horaires, statut, echelleLieu } from './manifestations.mjs';

const page = document.querySelector('.agenda');
const frise = page.querySelector('#frise');
const fiche = page.querySelector('#fiche');
const fermer = fiche.querySelector('.fermer');
const atlas = page.querySelector('#atlas');
const bascule = page.querySelector('.bascule');
const onglets = [...bascule.querySelectorAll('button')];
const mobile = matchMedia('(max-width: 860px), (max-height: 520px)');
const demo = page.dataset.reference;
const attente = document.querySelector('.attente')?.cloneNode(true);
let carte, actif, declencheur;
let evenements = [];
const boutons = new Map();

function element(tag, texte, classe) {
    const el = document.createElement(tag);
    if (texte) el.textContent = texte;
    if (classe) el.className = classe;
    return el;
}

function placerFiche() {
    if (!actif) return;
    if (!carte || (mobile.matches && !page.classList.contains('vue-carte'))) {
        boutons.get(actif.id).after(fiche);
    } else {
        atlas.append(fiche);
    }
}

function rendreVisible(el, aligner = false) {
    const haut = bascule.offsetHeight ? bascule.getBoundingClientRect().bottom : document.querySelector('.site-header').getBoundingClientRect().bottom;
    const rect = el.getBoundingClientRect();
    const marge = el === atlas ? 0 : 10;
    const sommet = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--compact-height')) || 0)
        + (page.querySelector('.demo')?.offsetHeight || 0) + bascule.offsetHeight;
    const min = sommet + marge;
    const delta = aligner || rect.top < Math.max(haut, min)
        ? rect.top - min : Math.max(0, rect.bottom - innerHeight + marge);
    if (delta) window.scrollBy({top: delta, behavior: 'instant'});
}

function vue(cible) {
    const plan = cible === 'atlas' && !!carte;
    page.classList.toggle('vue-carte', plan);
    onglets.forEach((b, i) => b.setAttribute('aria-pressed', String(plan === (i === 1))));
    placerFiche();
    if (plan) carte.cadrer();
    if (mobile.matches) {
        const el = plan ? atlas : actif ? boutons.get(actif.id).parentElement : frise.firstElementChild;
        if (el) rendreVisible(el, plan || !!actif);
    }
}
onglets.forEach(b => b.addEventListener('click', () => vue(b.getAttribute('aria-controls'))));
mobile.addEventListener('change', () => {
    page.classList.remove('vue-carte');
    onglets[0].setAttribute('aria-pressed', 'true');
    onglets[1].setAttribute('aria-pressed', 'false');
    placerFiche();
});

function refermer(retour = true) {
    if (!actif) return;
    const bouton = boutons.get(actif.id);
    bouton.setAttribute('aria-expanded', 'false');
    fiche.hidden = true;
    atlas.append(fiche);
    carte?.selectionner(null);
    if (retour) {
        const cible = [declencheur, bouton, carte?.repere(actif)].find(b => b?.offsetWidth) || onglets[0];
        cible.focus({preventScroll: true});
        if (cible.closest('#frise')) rendreVisible(cible);
        else if (mobile.matches) rendreVisible(atlas, true);
    }
    actif = null;
}
fermer.addEventListener('click', () => refermer());
window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented && !(CSS.supports('selector(:popover-open)') && document.querySelector('#site-menu:popover-open'))) refermer();
});

function ouvrir(e, commande) {
    const bouton = boutons.get(e.id);
    if (actif === e && commande === bouton) return refermer();
    if (actif) boutons.get(actif.id).setAttribute('aria-expanded', 'false');
    actif = e;
    if (commande) declencheur = commande;
    else if (declencheur.closest('#frise')) declencheur = bouton;
    bouton.setAttribute('aria-expanded', 'true');
    const contenu = fiche.querySelector('.details');
    const titre = element('h2', e.titre);
    titre.id = 'titre-fiche';
    contenu.replaceChildren(element('p', dateLongue(e), 'date'), titre);
    if (e.image?.startsWith('images/')) {
        const image = element('img');
        image.src = e.image;
        image.alt = e.alt;
        contenu.prepend(image);
    }
    contenu.append(element('p', statut(e), 'statut'));
    contenu.append(element('p', [e.commune, e.lieu].filter(Boolean).join(' · ')));
    const precisions = [horaires(e), e.type].filter(Boolean);
    if (precisions.length) contenu.append(element('p', precisions.join(' · ')));
    if (echelleLieu(e)) contenu.append(element('small', echelleLieu(e)));
    if (e.programme?.startsWith('https://')) {
        const lien = element('a', 'Programme');
        lien.href = e.programme;
        contenu.append(lien);
    }
    const groupe = evenements.filter(item => item.commune === e.commune);
    if (groupe.length > 1) {
        const suivant = groupe[(groupe.indexOf(e) + 1) % groupe.length];
        const autre = element('button', 'Autre date à ' + e.commune);
        autre.addEventListener('click', () => ouvrir(suivant));
        contenu.append(autre);
    }
    placerFiche();
    fiche.hidden = false;
    fiche.scrollTop = 0;
    carte?.selectionner(e);
    fermer.focus({preventScroll: true});
    if (mobile.matches || !carte) {
        if (page.classList.contains('vue-carte')) {
            rendreVisible(atlas, true);
            if (atlas.scrollHeight > atlas.clientHeight + 2) rendreVisible(fiche);
        } else rendreVisible(bouton.parentElement);
    } else {
        rendreVisible(bouton);
    }
}

function afficher(liste) {
    refermer(false);
    evenements = liste;
    boutons.clear();
    page.classList.toggle('vide', !liste.length);
    page.classList.toggle('court', liste.length > 0 && liste.length <= 2);
    if (!liste.length) {
        frise.replaceChildren(attente || element('p', 'Aucune manifestation annoncée pour le moment.', 'attente'));
        return;
    }
    const fil = element('ol');
    let annee;
    for (const e of liste) {
        const item = element('li');
        const date = dateCourte(e);
        const an = e.debut && !e.exception ? e.debut.slice(0, 4) : '';
        const bouton = element('button');
        bouton.setAttribute('aria-controls', 'fiche');
        bouton.setAttribute('aria-expanded', 'false');
        bouton.setAttribute('aria-label', [dateLongue(e), e.commune, e.titre, statut(e)].join(' · '));
        const quand = element('span', null, date[0].includes('–') ? 'quand periode' : 'quand');
        if (an && an !== annee) {
            item.append(element('span', an, 'annee'));
            annee = an;
        }
        if (liste.length <= 2 && (!e.fin || e.fin === e.debut)) {
            quand.append(element('em', dateLongue(e).split(' ')[0]));
        }
        quand.append(element('strong', date[0]), date[1]);
        const quoi = element('span', null, 'quoi');
        if (e === liste[0] && an && e.statut === 'confirmé') quoi.append(element('small', 'Prochain rendez-vous'));
        quoi.append(element('strong', e.commune), element('span', e.titre), element('span', statut(e), 'statut'));
        bouton.append(quand, quoi);
        bouton.addEventListener('click', () => ouvrir(e, bouton));
        boutons.set(e.id, bouton);
        item.append(bouton);
        fil.append(item);
    }
    frise.replaceChildren(fil);
}

async function lancer() {
    // Le HTML est déjà lisible sans script et pendant un chargement lent.
    const reponse = await fetch(demo ? 'data/agenda-demo.json' : 'data/agenda.json');
    if (!reponse.ok) throw new Error('Données indisponibles');
    const donnees = await reponse.json();
    function actualiser() {
        const liste = selection(donnees, 'agenda', demo ? new Date(demo) : new Date());
        if (frise.querySelector('ol, .attente') && liste.length === evenements.length && liste.every((e, i) => e === evenements[i])) return;
        afficher(liste);
        if (carte) {
            if (page.classList.contains('vue-carte')) vue('frise');
            carte.charger(liste);
            bascule.hidden = !liste.some(e => e.position);
        }
    }
    actualiser();
    if (!demo && donnees.length) {
        setInterval(actualiser, 30000);
        window.addEventListener('pageshow', actualiser);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) actualiser(); });
    }

    try {
        const { creerCarte } = await import('./carte.mjs');
        carte = await creerCarte(atlas.querySelector('.carte'), ouvrir);
        carte.charger(evenements);
        if (actif) {
            const focus = fiche.contains(document.activeElement);
            placerFiche();
            carte.selectionner(actif);
            if (focus) fermer.focus({preventScroll: true});
        }
        bascule.hidden = !evenements.some(e => e.position);
    } catch {
        page.classList.add('sans-carte');
        atlas.querySelector('.carte').hidden = true;
    }
}
lancer().catch(() => page.classList.add('sans-carte'));

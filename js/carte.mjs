import { statut, echelleLieu } from './manifestations.mjs';

// Planisphère équirectangulaire, parallèle de référence à 43,5°.
// Le dessin ne reçoit que des positions déjà publiques. Aucune géolocalisation.
const ratio = 1 / Math.cos(43.5 * Math.PI / 180);
const limiter = (n, min, max) => Math.min(max, Math.max(min, n));

export async function creerCarte(cadre, ouvrir) {
    const archives = !!cadre.closest('[data-archives]');
    const reponse = await fetch('data/carte/atlas.json');
    if (!reponse.ok) throw new Error('Fond indisponible');
    const donnees = await reponse.json();
    const villes = donnees.villes;
    delete donnees.villes;
    const chemins = Object.fromEntries(Object.entries(donnees).map(([k, v]) => [k, new Path2D(v)]));
    const canvas = cadre.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const reperes = cadre.querySelector('.reperes');
    const [plus, moins, centre] = cadre.querySelectorAll('.outils button');
    const relief = document.createElement('canvas');
    const image = new Image();
    const groupes = new Map();
    const cleGroupe = e => e.position?.join() + '/' + (archives ? e.commune : e.statut);
    const legende = document.createElement('div');
    legende.className = 'legende-carte';
    cadre.before(legende);
    let largeur, hauteur, lon, lat, echelle, actif, origine, raf, vueInitiale = true;
    const projeter = ([x, y]) => [largeur / 2 + (x - lon) * echelle, hauteur / 2 + (lat - y) * echelle * ratio];
    const minimum = () => Math.min(largeur / 360, hauteur / (180 * ratio));

    function cadrer() {
        largeur = cadre.clientWidth;
        hauteur = cadre.clientHeight;
        if (!largeur || !hauteur) return;
        vueInitiale = true;
        const points = [...groupes.values()].map(g => g.position);
        if (!points.length) {
            lon = largeur < 550 ? 6.27 : 6.02;
            lat = 43.58;
            echelle = Math.min(largeur / (largeur < 550 ? 2.26 : 3.65), hauteur / 2.45);
        } else {
            const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
            const ouest = Math.min(...xs), est = Math.max(...xs);
            const sud = Math.min(...ys), nord = Math.max(...ys);
            lon = (ouest + est) / 2;
            echelle = Math.min(largeur / 1.65, hauteur / 1.4,
                Math.max(100, largeur - (largeur < 540 ? 96 : 174)) / (est - ouest),
                Math.max(95, hauteur - 125) / ((nord - sud) * ratio));
            // Conserver le littoral et les reliefs autour de dates provençales proches.
            const provence = ouest > 4 && est < 8 && sud > 43 && nord < 44.8;
            if (provence && largeur > 600 && points.length > 1) {
                echelle = Math.min(echelle, largeur / 3.2, hauteur / 2.45);
            }
            if (archives && points.length > 6) {
                // Réserver la colonne du zoom sur les formats étroits.
                const marge = largeur < 620 ? 52 : 0;
                echelle = Math.min((largeur - marge - 66) / (est - ouest),
                    Math.max(80, hauteur - 92) / ((nord - sud) * ratio), largeur / 1.65, hauteur / 1.4);
                lon += marge / (2 * echelle);
            }
            // Laisser de la place aux cartouches, quelle que soit l'étendue.
            lat = (sud + nord) / 2 + 11 / (echelle * ratio);
            if (provence && largeur > 600 && hauteur > 420 && points.length > 1 && !(archives && points.length > 6)) lat -= .13;
            lon += (largeur < 540 ? 0 : 10) / echelle;
        }
        dessiner();
    }

    function fond() {
        const mer = ctx.createLinearGradient(0, 0, largeur * .4, hauteur);
        mer.addColorStop(0, '#d4e4dc');
        mer.addColorStop(1, '#92b8ba');
        ctx.fillStyle = mer;
        ctx.fillRect(0, 0, largeur, hauteur);
        ctx.save();
        const [x, y] = projeter([0, 0]);
        ctx.translate(x, y);
        ctx.scale(echelle / 1000, echelle * ratio / 1000);
        const unite = 900 / echelle;
        const local = echelle > 32;
        // Remplacer la géométrie mondiale à l'intérieur de l'extrait détaillé.
        function dessinerZone(region) {
            const prefixe = region ? 'europe_' : '';
            const terre = chemins[prefixe + 'terre'];
            ctx.save();
            if (local) {
                ctx.beginPath();
                ctx.rect(-7000, -53000, 25000, 16000);
                if (!region) ctx.rect(-1e6, -1e6, 2e6, 2e6);
                ctx.clip('evenodd');
            }
            ctx.lineJoin = 'round';
            for (const [large, couleur] of [[15, '#537e8059'], [13, '#c6dcd5'], [8, '#749d9c'], [6, '#dbe6d6'], [2, '#637e77']]) {
                ctx.lineWidth = large * unite * limiter(echelle / 95, .09, 1);
                ctx.strokeStyle = couleur;
                ctx.stroke(terre);
            }
            ctx.fillStyle = '#efe3c4';
            ctx.fill(terre, 'evenodd');
            if (region) {
                if (image.complete && image.naturalWidth) {
                    ctx.save();
                    ctx.clip(terre, 'evenodd');
                    ctx.globalAlpha = .86;
                    ctx.drawImage(relief, 3000, -45000, 6000, 2000);
                    ctx.restore();
                }
                ctx.fillStyle = '#90b4b2';
                ctx.fill(chemins.europe_lacs);
                ctx.strokeStyle = '#709ea48c';
                ctx.lineWidth = 1.2 * unite;
                ctx.stroke(chemins.europe_eau);
            }
            ctx.lineWidth = 1.2 * unite;
            ctx.strokeStyle = '#87543699';
            ctx.setLineDash([5 * unite, 3 * unite]);
            ctx.stroke(chemins[prefixe + 'limites']);
            ctx.restore();
        }
        dessinerZone(false);
        if (local) dessinerZone(true);
        ctx.restore();
        ctx.beginPath();
        const pas = [0.1, .25, .5, 1, 2, 5, 10, 20, 45, 90].find(p => p * echelle > 100) || 90;
        for (let x = (largeur / 2 - lon * echelle) % (pas * echelle); x < largeur; x += pas * echelle) {
            ctx.moveTo(x, 0); ctx.lineTo(x, hauteur);
        }
        for (let y = (hauteur / 2 + lat * echelle * ratio) % (pas * echelle * ratio); y < hauteur; y += pas * echelle * ratio) {
            ctx.moveTo(0, y); ctx.lineTo(largeur, y);
        }
        ctx.lineWidth = .7;
        ctx.strokeStyle = '#72593434';
        ctx.stroke();
    }

    function dessiner() {
        if (!largeur || !hauteur) return;
        const densite = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(largeur * densite);
        canvas.height = Math.round(hauteur * densite);
        ctx.scale(densite, densite);
        fond();
        const outils = cadre.querySelector('.outils');
        const occupes = [[outils.offsetLeft - 7, outils.offsetTop - 5, largeur, outils.offsetTop + outils.offsetHeight + 5], [0, hauteur - 24, largeur, hauteur]];
        if (!groupes.size) {
            if (cadre.clientWidth === cadre.closest('.programme').clientWidth) occupes.push([0,0,largeur,hauteur*.16]);
            else occupes.push([0,0,largeur*.19,hauteur]);
        }
        const libre = r => r[0] > 4 && r[2] < largeur - 4 && r[1] > 2 && r[3] < hauteur &&
            !occupes.some(b => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]);
        const marques = [];
        const noms = new Set();
        const dense = archives && groupes.size > 6 && (largeur < 620 || hauteur < 380);
        reperes.classList.toggle('dense', dense);
        const taille = dense ? 32 : 44;
        // Calculer une position proche du point source, en ménageant la place des voisins.
        const points = archives ? [...groupes.values()].map(g => projeter(g.position)) : [];
        for (const g of groupes.values()) {
            const [px, py] = projeter(g.position);
            const bouton = g.bouton;
            const visible = px > 0 && py > 0 && px < largeur && py < hauteur;
            bouton.hidden = !visible;
            if (!visible) continue;
            // Décaler les repères trop proches, en gardant un trait vers leur position exacte.
            let x = px, y = py;
            const placeLibre = () => libre([x-taille/2,y-taille-1,x+taille/2,y+3]);
            if (archives && !placeLibre()) {
                let meilleur = Infinity;
                let choix = [px, py];
                for (let i = 1; i < 700; i++) {
                    const rayon = 7 * Math.sqrt(i);
                    if (rayon > meilleur) break;
                    x = px + Math.cos(i * 2.4) * rayon;
                    y = py + Math.sin(i * 2.4) * rayon;
                    if (!placeLibre()) continue;
                    let cout = rayon;
                    for (const [a,b] of points) {
                        if (a !== px || b !== py) cout += Math.max(0, taille - Math.hypot(a-x, b-y));
                    }
                    if (cout < meilleur) {
                        meilleur = cout;
                        choix = [x, y];
                    }
                }
                [x,y] = choix;
            }
            for (let i = 0; !archives && i < 120 && !placeLibre(); i++) {
                x = px + Math.cos(i * 2.4) * 13 * Math.sqrt(i);
                y = py + Math.sin(i * 2.4) * 13 * Math.sqrt(i);
            }
            if (x !== px || y !== py) {
                ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(x,y-(dense ? 14 : 20));
                ctx.lineWidth = 1; ctx.strokeStyle = '#70232c'; ctx.stroke();
            }
            bouton.style.left = x + 'px';
            bouton.style.top = y + 'px';
            occupes.push([x-taille/2,y-taille-1,x+taille/2,y+4]);
            marques.push([g.liste[0].commune, x, y, g.liste.includes(actif)]);
            noms.add(g.liste[0].commune);
        }
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        function nom(texte, x, y, important, marque) {
            if (x < 0 || y < 0 || x > largeur || y > hauteur) return;
            ctx.font = (dense ? (important ? 'bold 13px' : '12px') : important ? 'bold 16px' : '14px') + ' Georgia, serif';
            const l = ctx.measureText(texte).width;
            const centre = limiter(x - l/2, 10, largeur - l - 10) - x;
            const positions = marque ? [[centre,16],[28,-19],[-l-28,-19],[centre,-57]] : [[9,0],[-l-9,0],[-l/2,15],[-l/2,-15]];
            if (archives && marque) {
                const pas = taille / 2 + 6;
                positions.push([centre, 24], [centre, -taille-13], [pas,-15], [-l-pas,-15],
                    [-l+10,16], [-10,16], [-10,-taille-13], [-l+10,-taille-13]);
            }
            for (const [dx,dy] of positions) {
                const a = x + dx, b = y + dy;
                const boite = [a-4, b-10, a+l+4, b+10];
                if (!libre(boite)) continue;
                ctx.strokeStyle = '#fff9e6ef'; ctx.lineWidth = 4;
                ctx.strokeText(texte, a, b);
                ctx.fillStyle = important ? '#641525' : '#443827';
                ctx.fillText(texte, a, b);
                occupes.push(archives && marque ? [a-6,b-11,a+l+6,b+11] : [a-20,b-19,a+l+20,b+19]);
                if (!marque) {
                    ctx.beginPath(); ctx.arc(x, y, important ? 5 : 2.8, 0, Math.PI*2);
                    ctx.fill(); ctx.strokeStyle = '#fff7df'; ctx.lineWidth = 1.5; ctx.stroke();
                }
                break;
            }
        }
        if (archives) marques.sort((a,b) => b[3] - a[3] || b[0].length - a[0].length);
        for (const [ville,x,y] of marques) nom(ville,x,y,true,true);
        const rose = cadre.querySelector('.rose');
        const coin = [largeur-116,hauteur-136,largeur-10,hauteur-30];
        rose.toggleAttribute('hidden', !libre(coin));
        if (!rose.hasAttribute('hidden')) occupes.push(coin);
        if (echelle > 80) {
            const [x,y] = projeter([6.17,42.89]);
            const w = Math.min(245,largeur*.57);
            const boite = [x-w/2,y-18,x+w/2,y+18];
            if (libre(boite)) {
                ctx.save();
                ctx.font = 'italic 19px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#30565c';
                ctx.letterSpacing = '2px';
                ctx.fillText('Mer Méditerranée', x, y, w);
                ctx.restore();
                occupes.push(boite);
            }
        }
        for (const [ville, pos] of Object.entries(villes)) {
            if (!noms.has(ville)) nom(ville,...projeter(pos),ville === 'Fréjus',false);
        }
        plus.disabled = echelle >= 3000;
        moins.disabled = echelle <= minimum();
    }

    function deplacer(dx, dy, facteur = 1) {
        vueInitiale = false;
        lon = limiter(lon + dx / echelle, -180, 180);
        lat = limiter(lat - dy / (echelle * ratio), -90, 90);
        echelle = limiter(echelle * facteur, minimum(), 3000);
        if (!raf) raf = requestAnimationFrame(() => { raf = null; dessiner(); });
    }
    plus.onclick = () => deplacer(0, 0, 1.55);
    moins.onclick = () => deplacer(0, 0, 1 / 1.55);
    centre.onclick = cadrer;
    cadre.tabIndex = 0;
    cadre.setAttribute('aria-label', 'Carte des manifestations. Flèches pour déplacer, plus et moins pour zoomer, Origine pour recentrer.');
    cadre.addEventListener('keydown', e => {
        if (e.target !== cadre) return;
        const touches = { ArrowLeft: [-70,0], ArrowRight: [70,0], ArrowDown: [0,70], ArrowUp: [0,-70], '+':[0,0,1.55], '-':[0,0,1/1.55] };
        if (e.key === 'Home') cadrer();
        else if (Object.hasOwn(touches, e.key)) deplacer(...touches[e.key]);
        else return;
        e.preventDefault();
    });
    canvas.onpointerdown = e => {
        if (e.button || !e.isPrimary) return;
        canvas.setPointerCapture(e.pointerId);
        origine = [e.clientX, e.clientY];
    };
    canvas.onpointermove = e => {
        if (!origine || !canvas.hasPointerCapture(e.pointerId)) return;
        deplacer(origine[0] - e.clientX, origine[1] - e.clientY);
        origine = [e.clientX, e.clientY];
    };
    canvas.onlostpointercapture = () => { origine = null; };

    function charger(liste) {
        actif = null;
        legende.replaceChildren();
        const etats = new Set(liste.filter(e => e.position).map(e => e.statut));
        for (const valeur of archives ? ['effectué', 'confirmé'] : ['pressenti', 'confirmé']) {
            if (!etats.has(valeur)) continue;
            const label = document.createElement('span');
            label.className = valeur;
            label.textContent = statut({statut: valeur}, archives);
            legende.append(label);
        }
        legende.hidden = !etats.size || (archives && !etats.has('confirmé'));
        groupes.clear();
        reperes.replaceChildren();
        for (const e of liste) {
            if (!e.position) continue;
            const cle = cleGroupe(e);
            if (!groupes.has(cle)) groupes.set(cle, {position: e.position, liste: []});
            groupes.get(cle).liste.push(e);
        }
        for (const g of groupes.values()) {
            const b = document.createElement('button');
            const n = g.liste.length;
            b.type = 'button';
            b.setAttribute('aria-controls', 'fiche');
            b.setAttribute('aria-expanded', 'false');
            const premier = g.liste[0];
            const pressenti = premier.statut === 'pressenti';
            b.classList.toggle('pressenti', pressenti);
            const etatsGroupe = [...new Set(g.liste.map(e => statut(e, archives)))];
            b.classList.toggle('echue', archives && g.liste.every(e => e.statut === 'confirmé'));
            b.setAttribute('aria-label', [premier.commune, n > 1 ? n + ' manifestations' : premier.titre,
                etatsGroupe.join(' / '), echelleLieu(premier)].filter(Boolean).join(' · '));
            b.title = b.getAttribute('aria-label');
            b.textContent = (pressenti ? '?' : '') + (n > 1 ? n : '');
            b.onclick = () => ouvrir(g.liste[(g.liste.indexOf(actif) + 1) % n], b);
            g.bouton = b;
            reperes.append(b);
        }
        cadre.hidden = false;
        cadrer();
    }
    function selectionner(e) {
        actif = e;
        for (const g of groupes.values()) g.bouton.setAttribute('aria-expanded', String(g.liste.includes(e)));
        if (e?.position && !vueInitiale) {
            [lon,lat] = e.position;
            dessiner();
        }
    }
    new ResizeObserver(() => {
        if (vueInitiale) cadrer();
        else {
            largeur = cadre.clientWidth;
            hauteur = cadre.clientHeight;
            dessiner();
        }
    }).observe(cadre);
    // Estomper les bords du relevé régional dans le fond mondial.
    image.onload = () => {
        relief.width = image.naturalWidth;
        relief.height = image.naturalHeight;
        const ombres = relief.getContext('2d');
        ombres.drawImage(image, 0, 0);
        ombres.globalCompositeOperation = 'destination-in';
        for (const [x, y] of [[relief.width, 0], [0, relief.height]]) {
            const fondu = ombres.createLinearGradient(0, 0, x, y);
            fondu.addColorStop(0, 'transparent');
            fondu.addColorStop(x ? .09 : .21, 'black');
            fondu.addColorStop(.97, 'black');
            fondu.addColorStop(1, 'transparent');
            ombres.fillStyle = fondu;
            ombres.fillRect(0, 0, relief.width, relief.height);
        }
        dessiner();
    };
    image.src = 'data/carte/relief.webp';
    return { charger, cadrer, selectionner, repere: e => groupes.get(cleGroupe(e))?.bouton };
}

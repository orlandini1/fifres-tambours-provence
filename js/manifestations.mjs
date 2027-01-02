// Classement commun à l'Agenda et aux futures Archives. Aucune écriture du statut.
const paris = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

export function datePrecise(s) {
    return /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
}

export function classer(e, instant = new Date()) {
    if (e.exception) return null;
    if (e.statut === 'effectué') return 'archives';
    const pressenti = e.statut === 'pressenti' && e.annonce === true;
    if (!pressenti && e.statut !== 'confirmé') return null;
    if (!datePrecise(e.debut) || (e.fin != null && (!datePrecise(e.fin) || e.fin < e.debut))) return null;
    const fin = e.fin || e.debut;
    const parts = Object.fromEntries(paris.formatToParts(instant).map(p => [p.type, p.value]));
    const maintenant = `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
    const passe = e.heureFin ? maintenant >= fin + ' ' + e.heureFin : maintenant.slice(0, 10) > fin;
    if (!passe) return 'agenda';
    return pressenti ? null : 'archives';
}

export function selection(donnees, vue, instant = new Date()) {
    const cle = e => (e.debut || '') + (e.heure || '');
    return donnees.filter(e => classer(e, instant) === vue)
        .sort((a, b) => cle(a).localeCompare(cle(b)) * (vue === 'archives' ? -1 : 1));
}

function jour(iso, options) {
    return new Date(iso + 'T12:00Z').toLocaleDateString('fr-FR', { timeZone: 'UTC', ...options });
}

export function dateLongue(e) {
    if (!e.debut) return e.periode || 'Date à préciser';
    const format = { day: 'numeric', month: 'long', year: 'numeric' };
    if (!e.fin || e.fin === e.debut) return jour(e.debut, { weekday: 'long', ...format });
    return 'Du ' + jour(e.debut, {
        day: 'numeric',
        month: e.fin.slice(0, 7) === e.debut.slice(0, 7) ? undefined : 'long',
        year: e.fin.slice(0, 4) === e.debut.slice(0, 4) ? undefined : 'numeric'
    }) + ' au ' + jour(e.fin, format);
}

export function dateCourte(e) {
    if (!e.debut) return ['', e.periode || ''];
    const mois = iso => jour(iso, { month: 'short' });
    const numero = iso => jour(iso, { day: 'numeric' });
    const dernier = e.fin && e.fin !== e.debut ? e.fin : null;
    const deuxMois = dernier && dernier.slice(0, 7) !== e.debut.slice(0, 7);
    return [
        numero(e.debut) + (dernier && !deuxMois ? '–' + numero(dernier) : ''),
        mois(e.debut) + (deuxMois ? ' – ' + numero(dernier) + ' ' + mois(dernier) : '')
    ];
}

export function horaires(e) {
    if (e.exception === 'reportée') return '';
    const heure = s => s.replace(':', ' h ');
    if (e.horaires) return e.horaires;
    if (e.fin && e.fin !== e.debut) {
        return [e.heure && 'Début à ' + heure(e.heure), e.heureFin && 'Fin à ' + heure(e.heureFin)].filter(Boolean).join(' · ');
    }
    return [e.heure && heure(e.heure), e.heureFin && (e.heure ? '' : 'Fin à ') + heure(e.heureFin)].filter(Boolean).join(' – ');
}

export function statut(e, archives = false) {
    if (e.statut === 'effectué') return 'Effectué';
    if (archives && e.statut === 'confirmé') return 'Date échue — réalisation à vérifier';
    return e.statut === 'pressenti' ? 'Pressenti — sous réserve de confirmation' : 'Confirmé';
}

export function echelleLieu(e) {
    return e.position && e.precision === 'commune' ? 'Repère à l’échelle de la commune' : '';
}
